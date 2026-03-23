import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { verifyToken } from './jwt.util';
import { SessionData } from './session.types';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const authHeader: string | undefined = request.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const cookieToken = this.extractTokenFromCookie(request.headers.cookie);

    const token = bearerToken ?? cookieToken;

    if (!token) {
      throw new UnauthorizedException('Missing authentication token');
    }

    const session = verifyToken(token);
    request.user = session as SessionData;

    return true;
  }

  private extractTokenFromCookie(cookieHeader?: string): string | undefined {
    if (!cookieHeader) return undefined;
    const cookies = cookieHeader.split(';').map((c) => c.trim());
    const session = cookies.find((c) => c.startsWith('session='));
    if (!session) return undefined;
    return session.split('=')[1];
  }
}

