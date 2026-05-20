const TOKEN_KEY = "connectly_auth_token";
const EXPIRES_KEY = "connectly_auth_expires_at";

export function setAuthToken(token: string, expiresInMs: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(
    EXPIRES_KEY,
    String(Date.now() + expiresInMs)
  );
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = window.localStorage.getItem(TOKEN_KEY);
  const expiresAt = window.localStorage.getItem(EXPIRES_KEY);
  if (!token || !expiresAt) return null;
  if (Date.now() > Number(expiresAt)) {
    clearAuthToken();
    return null;
  }
  return token;
}

export function clearAuthToken(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(EXPIRES_KEY);
}

export const RESET_PASSWORD_REQUIREMENTS =
  "At least 8 characters, one uppercase letter, one number, and one special character (!@#$%^&*()_+-=[]{};':\"\\|,.<>/?).";

export function validateResetPassword(password: string): string | null {
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/\d/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  return null;
}
