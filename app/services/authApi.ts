import type { LoginCredentials, User } from '../types/user';

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; errorMessage: string };

export async function fetchCurrentUser(): Promise<User | null> {
  const response = await fetch('/api/auth/me', {
    credentials: 'include',
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResult> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(credentials),
  });

  const responseBody = await response.json();

  if (!response.ok) {
    const errorMessage =
      typeof responseBody.detail === 'string'
        ? responseBody.detail
        : 'Invalid username or password';

    return { ok: false, errorMessage };
  }

  return { ok: true, user: responseBody };
}

export async function logoutUser(): Promise<void> {
  const response = await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`Logout failed with status ${response.status}`);
  }
}
