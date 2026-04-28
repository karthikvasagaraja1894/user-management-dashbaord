export type UserRole = 'admin' | 'viewer';

export interface AuthUser {
  username: string;
  role: UserRole;
}