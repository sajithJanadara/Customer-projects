import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../../app/config/env.js';
import { AppError } from '../../shared/errors/AppError.js';
import { UserModel } from './user.model.js';
import { verifyPassword } from './password.js';
import type { AuthClaims, AuthUser } from './auth.types.js';

function signAccess(user: AuthUser): string {
  return jwt.sign(
    { sub: user.id, customerId: user.customerId, role: user.role, type: 'access' } satisfies AuthClaims,
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'] }
  );
}

function signRefresh(user: AuthUser): string {
  return jwt.sign(
    { sub: user.id, customerId: user.customerId, role: user.role, type: 'refresh' } satisfies AuthClaims,
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'] }
  );
}

export function toAuthUser(user: { _id: unknown; customerId: string; email: string; name: string; role: string }): AuthUser {
  return {
    id: String(user._id),
    customerId: user.customerId,
    email: user.email,
    name: user.name,
    role: user.role as AuthUser['role']
  };
}

export async function login(email: string, password: string) {
  const user = await UserModel.findOne({ email: email.toLowerCase(), active: true }).select('+passwordHash').lean();
  if (!user || !(await verifyPassword(user.passwordHash, password))) {
    throw new AppError('INVALID_CREDENTIALS', 'Invalid email or password.', 401);
  }

  const authUser = toAuthUser(user);
  return { accessToken: signAccess(authUser), refreshToken: signRefresh(authUser), user: authUser };
}

export async function refresh(refreshToken: string) {
  try {
    const claims = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as AuthClaims;
    if (claims.type !== 'refresh') throw new Error();

    const user = await UserModel.findOne({
      _id: claims.sub,
      customerId: claims.customerId,
      active: true
    }).lean();

    if (!user) throw new Error();

    const authUser = toAuthUser(user);
    return { accessToken: signAccess(authUser), user: authUser };
  } catch {
    throw new AppError('INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired.', 401);
  }
}
