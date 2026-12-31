import {
  createParamDecorator,
  Inject,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { parseCookie } from 'cookie';
import type { Request } from 'express';
import { AuthService, type PublicUser } from './auth.service.js';

type AuthRequest = Request & { user: PublicUser };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const bearer = /^Bearer (.+)$/i.exec(request.headers.authorization ?? '');
    const token =
      bearer?.[1] ?? parseCookie(request.headers.cookie ?? '').session;
    request.user = await this.auth.identify(token ?? '');
    return true;
  }
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<AuthRequest>().user,
);
