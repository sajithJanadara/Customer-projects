import type { RequestHandler } from 'express';
import { env } from '../../app/config/env.js';
import { AppError } from '../../shared/errors/AppError.js';
import { login, refresh } from './auth.service.js';
import { loginSchema } from './auth.schemas.js';

const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/api/v1/auth'
};

export const loginHandler: RequestHandler = async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const result = await login(input.email, input.password);
    res.cookie('refreshToken', result.refreshToken, { ...refreshCookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
    res.json({ accessToken: result.accessToken, user: result.user });
  } catch (error) {
    next(error);
  }
};

export const refreshHandler: RequestHandler = async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) throw new AppError('UNAUTHORIZED', 'Refresh token is missing.', 401);
    const result = await refresh(token);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const logoutHandler: RequestHandler = (_req, res) => {
  res.clearCookie('refreshToken', refreshCookieOptions);
  res.status(204).send();
};

export const meHandler: RequestHandler = (req, res, next) => {
  if (!req.auth) {
    next(new AppError('UNAUTHORIZED', 'Authentication is required.', 401));
    return;
  }
  res.json(req.auth);
};
