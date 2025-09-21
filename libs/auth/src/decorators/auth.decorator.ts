import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Auth0User } from '../interfaces/auth.interface';

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): Auth0User => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);