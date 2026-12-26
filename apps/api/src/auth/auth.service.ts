import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { compare, hash, truncates } from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { Prisma } from '../generated/prisma/client.js';
import { ENV, type Env } from '../config/env.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CredentialsDto } from './credentials.dto.js';

const publicFields = { id: true, email: true } as const;
export type PublicUser = { id: number; email: string };

@Injectable()
export class AuthService {
  private readonly key: Uint8Array;
  readonly cookieOptions;

  constructor(
    @Inject(PrismaService) private readonly db: PrismaService,
    @Inject(ENV) env: Env,
  ) {
    this.key = new TextEncoder().encode(env.JWT_SECRET);
    this.cookieOptions = {
      httpOnly: true,
      sameSite: 'lax' as const,
      path: '/',
      secure: env.WEB_URL.startsWith('https://'),
    };
  }

  async register(dto: CredentialsDto) {
    if (truncates(dto.password))
      throw new BadRequestException({ code: 'INVALID_INPUT' });
    const passwordHash = await hash(dto.password, 12);
    try {
      return await this.db.user.create({
        data: { email: dto.email.toLowerCase(), passwordHash },
        select: publicFields,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({ code: 'EMAIL_TAKEN' });
      }
      throw error;
    }
  }

  async login(dto: CredentialsDto) {
    const user = await this.db.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (
      !user ||
      truncates(dto.password) ||
      !(await compare(dto.password, user.passwordHash))
    ) {
      throw new UnauthorizedException({ code: 'INVALID_LOGIN' });
    }
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(String(user.id))
      .setExpirationTime('1h')
      .sign(this.key);
    return { token, user: { id: user.id, email: user.email } };
  }

  async identify(token: string): Promise<PublicUser> {
    const denied = new UnauthorizedException({ code: 'UNAUTHENTICATED' });
    let id: number;
    try {
      const { payload } = await jwtVerify(token, this.key, {
        algorithms: ['HS256'],
        requiredClaims: ['exp', 'sub'],
      });
      id = Number(payload.sub);
    } catch {
      throw denied;
    }
    if (!Number.isSafeInteger(id) || id < 1) throw denied;
    const user = await this.db.user.findUnique({
      where: { id },
      select: publicFields,
    });
    if (!user) throw denied;
    return user;
  }
}
