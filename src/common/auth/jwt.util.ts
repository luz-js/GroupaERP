import jwt, { JwtPayload } from 'jsonwebtoken';
import { SessionData } from './session.types';
import { ApiError } from '../http/api-error';

type ExpirationMagnitude = 'h' | 'd';

const getEnvNumber = (name: string, defaultValue: number): number => {
  const value = process.env[name];
  if (!value) return defaultValue;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? defaultValue : parsed;
};

const getEnv = (name: string, defaultValue?: string): string => {
  const value = process.env[name];
  if (!value && defaultValue === undefined) {
    throw new ApiError({
      status: 500,
      message: `${name} is not configured`,
      error: 'UNEXPECTED_ERROR',
      errorCode: 'ENV_VAR_MISSING',
      details: { name },
    });
  }
  return value ?? defaultValue ?? '';
};

export const getSessionExpirationDate = (): Date => {
  const expirationTime = getEnvNumber('EXPIRATION_TIME', 8);
  const magnitude = (process.env.EXPIRATION_MAGNITUDE as ExpirationMagnitude | undefined) ?? 'h';

  const now = new Date();
  if (magnitude === 'd') {
    now.setDate(now.getDate() + expirationTime);
  } else {
    now.setHours(now.getHours() + expirationTime);
  }
  return now;
};

export const generateToken = (payload: SessionData): string => {
  const secret = getEnv('JWT_SECRET');
  const expirationTime = getEnvNumber('EXPIRATION_TIME', 8);
  const magnitude = (process.env.EXPIRATION_MAGNITUDE as ExpirationMagnitude | undefined) ?? 'h';

  return jwt.sign(payload, secret, {
    expiresIn: `${expirationTime}${magnitude}`,
  });
};

export const verifyToken = (token: string): SessionData => {
  const secret = getEnv('JWT_SECRET');
  const decoded = jwt.verify(token, secret) as JwtPayload & SessionData;
  return {
    username: decoded.username,
    businessId: decoded.businessId,
    costCenterId: decoded.costCenterId,
    name: decoded.name,
    userId: decoded.userId,
    ipAddress: decoded.ipAddress,
  };
};

export const getSessionCookie = (token: string): string => {
  const expires = getSessionExpirationDate().toUTCString();
  const parts = [
    `session=${token}`,
    `Expires=${expires}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
  ];

  if (process.env.COOKIE_SECURE !== 'false') {
    parts.push('Secure');
  }

  return parts.join('; ');
};

