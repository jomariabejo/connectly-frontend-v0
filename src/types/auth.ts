export interface RegisterUserDto {
  email: string;
  password: string;
  username: string;
  firstName: string;
  lastName: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}

export type { LoginResponse } from "@/types/platform";

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ResendVerificationRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token?: string | null;
  otp?: string | null;
  newPassword: string;
}

export interface GenericResponse<T> {
  message: string;
  data: T | null;
}

export interface ErrorResponse {
  status: number;
  error: string;
  message: string;
  timestamp: number;
}

export interface UserResponseDto {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  enabled: boolean;
  active: boolean;
  accountPrivate: boolean | null;
  createdAt: string;
  updatedAt: string;
}
