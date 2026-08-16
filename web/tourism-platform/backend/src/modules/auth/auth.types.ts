export type Role = 'ADMIN' | 'EDITOR';

export interface AuthUser {
  id: string;
  customerId: string;
  email: string;
  name: string;
  role: Role;
}

export interface AuthClaims {
  sub: string;
  customerId: string;
  role: Role;
  type: 'access' | 'refresh';
}
