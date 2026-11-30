export interface User {
  id: string;
  username: string;
  email: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegistrationPayload {
  username: string;
  email: string;
  password: string;
}

export interface UserUpdatePayload {
  username?: string;
  email?: string;
}

export interface FieldValidationError {
  field: string;
  message: string;
}
