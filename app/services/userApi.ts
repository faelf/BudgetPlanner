import type {
  FieldValidationError,
  RegistrationPayload,
  User,
  UserUpdatePayload,
} from '../types/user';

export type RegisterUserResult =
  | { ok: true; user: User }
  | { ok: false; error: FieldValidationError };

export type UpdateUserResult =
  | { ok: true; user: User }
  | { ok: false; error: FieldValidationError };

export async function fetchAllUsers(): Promise<User[]> {
  const response = await fetch('/api/user/get/all', {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchUserById(userId: string): Promise<User> {
  const response = await fetch(`/api/user/get/${userId}`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'User not found.'
        : `Request failed with status ${response.status}`
    );
  }

  return response.json();
}

export async function registerUser(
  payload: RegistrationPayload
): Promise<RegisterUserResult> {
  const response = await fetch('/api/user/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const responseBody = await response.json();

  if (!response.ok) {
    const validationError: FieldValidationError =
      responseBody.detail && typeof responseBody.detail === 'object'
        ? responseBody.detail
        : { field: 'form', message: 'Unable to complete registration' };

    return { ok: false, error: validationError };
  }

  return { ok: true, user: responseBody };
}

export async function updateUserById(
  userId: string,
  payload: UserUpdatePayload
): Promise<UpdateUserResult> {
  const response = await fetch(`/api/user/update/${userId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  const responseBody = await response.json();

  if (!response.ok) {
    if (responseBody.detail && typeof responseBody.detail === 'object') {
      return { ok: false, error: responseBody.detail };
    }

    const message =
      typeof responseBody.detail === 'string'
        ? responseBody.detail
        : `Request failed with status ${response.status}`;

    return { ok: false, error: { field: 'form', message } };
  }

  return { ok: true, user: responseBody };
}

export async function deleteUserById(userId: string): Promise<void> {
  const response = await fetch(`/api/user/delete/${userId}`, {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'This user no longer exists.'
        : `Request failed with status ${response.status}`
    );
  }
}
