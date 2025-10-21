// src/types.ts

export interface LoginResponse {
  token?: string;
  requires2FA?: boolean;
  message?: string;
}

export interface UserProfile {
  userId: number;
  username: string;
  email: string;
}
