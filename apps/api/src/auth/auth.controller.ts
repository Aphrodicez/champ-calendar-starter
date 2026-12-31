import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiNoContentResponse, ApiOkResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuthGuard, CurrentUser } from './auth.guard.js';
import { AuthService, type PublicUser } from './auth.service.js';
import { CredentialsDto } from './credentials.dto.js';

@Controller('auth')
export class AuthController {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  @Post('register')
  register(@Body() dto: CredentialsDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  @ApiOkResponse({ description: 'Signed in. The browser stores the session cookie.' })
  @ApiUnauthorizedResponse({ description: 'Invalid email or password.' })
  @HttpCode(200)
  async login(
    @Body() dto: CredentialsDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { user, token } = await this.auth.login(dto);
    response.cookie('session', token, {
      ...this.auth.cookieOptions,
      maxAge: 3600000,
    });
    return user;
  }

  @Get('me')
  @ApiCookieAuth()
  @ApiOkResponse({ description: 'The signed-in user’s ID and email.' })
  @ApiUnauthorizedResponse({ description: 'Sign in with POST /auth/login first.' })
  @UseGuards(AuthGuard)
  me(@CurrentUser() user: PublicUser) {
    return user;
  }

  @Post('logout')
  @ApiNoContentResponse({ description: 'Session cookie cleared.' })
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie('session', this.auth.cookieOptions);
  }
}
