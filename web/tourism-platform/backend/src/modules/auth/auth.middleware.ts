import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../app/config/env.js';
import { AppError } from '../../shared/errors/AppError.js';
import type { AuthClaims, AuthUser, Role } from './auth.types.js';
import { UserModel } from './user.model.js';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthUser;
    }
  }
}

function verifyAccess(token: string): AuthClaims {
  try {
    const claims = jwt.verify(token, env.JWT_ACCESS_SECRET) as AuthClaims;
    if (claims.type !== 'access') throw new Error('Wrong token type');
    return claims;
  } catch {
    throw new AppError('UNAUTHORIZED', 'Authentication is required.', 401);
  }
}

export const requireAuth: RequestHandler = async (req, _res, next) => {
  try {
    const header = req.header('authorization');
    if (!header?.startsWith('Bearer ')) throw new AppError('UNAUTHORIZED', 'Authentication is required.', 401);

    const claims = verifyAccess(header.slice(7));
    const user = await UserModel.findOne({
      _id: claims.sub,
      customerId: claims.customerId,
      active: true
    }).lean();

    if (!user) throw new AppError('UNAUTHORIZED', 'User is inactive or no longer exists.', 401);

    req.auth = {
      id: user._id.toString(),
      customerId: user.customerId,
      email: user.email,
      name: user.name,
      role: user.role as Role
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const requireRoles = (...roles: Role[]): RequestHandler => (req, _res, next) => {
  if (!req.auth) {
    next(new AppError('UNAUTHORIZED', 'Authentication is required.', 401));
    return;
  }
  if (!roles.includes(req.auth.role)) {
    next(new AppError('FORBIDDEN', 'You do not have permission to perform this action.', 403));
    return;
  }
  next();
};
