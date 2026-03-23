import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { SessionData } from './session.types';

export const User = createParamDecorator((_data: unknown, ctx: ExecutionContext): SessionData | undefined => {
  const request = ctx.switchToHttp().getRequest();
  return request.user as SessionData | undefined;
});

