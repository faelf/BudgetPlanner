import { useState } from 'react';

import { registerUser } from '../../services/userApi';
import type { FieldValidationError, RegistrationPayload } from '../../types/user';

import { CircleAlert, KeyRound, Mail, UserRound } from 'lucide-react';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export default function Register({ onSwitchToLogin }: RegisterProps) {
  const [validationError, setValidationError] = useState<FieldValidationError | null>(null);
  const [formData, setFormData] = useState<RegistrationPayload>({
    username: '',
    email: '',
    password: '',
  });

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setFormData((previousFormData) => ({
      ...previousFormData,
      [name]: value,
    }));

    if (validationError?.field === name) {
      setValidationError(null);
    }
  }

  async function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const registrationResult = await registerUser(formData);

      if (!registrationResult.ok) {
        setValidationError(registrationResult.error);
        return;
      }

      onSwitchToLogin();
    } catch {
      setValidationError({
        field: 'form',
        message: 'Unable to connect to the server',
      });
    }
  }

  const isUsernameInvalid = validationError?.field === 'username';
  const isEmailInvalid = validationError?.field === 'email';

  return (
    <form className='form-grid bg-1 shadow-lg' onSubmit={handleFormSubmit}>
      <h2 className='m-0'>Register</h2>

      <label className={`form-control form-adorn${isUsernameInvalid ? ' is-invalid' : ''}`}>
        <div className='form-adorn-icon' aria-hidden='true'>
          <UserRound size='1em' />
        </div>
        <input
          className='form-ghost'
          type='text'
          name='username'
          placeholder='Enter your username'
          value={formData.username}
          onChange={handleInputChange}
          autoComplete='username'
        />
      </label>

      <label className={`form-control form-adorn${isEmailInvalid ? ' is-invalid' : ''}`}>
        <div className='form-adorn-icon' aria-hidden='true'>
          <Mail size='1em' />
        </div>
        <input
          className='form-ghost'
          type='email'
          name='email'
          placeholder={isEmailInvalid ? validationError.message : 'Enter your email'}
          value={formData.email}
          onChange={handleInputChange}
          autoComplete='email'
        />
      </label>

      <label className='form-control form-adorn'>
        <div className='form-adorn-icon' aria-hidden='true'>
          <KeyRound size='1em' />
        </div>
        <input
          className='form-ghost'
          type='password'
          name='password'
          placeholder='Enter your password'
          value={formData.password}
          onChange={handleInputChange}
          autoComplete='new-password'
        />
      </label>

      <button type='submit' className='theme-inverse btn-solid btn-styled w-100'>
        Register
      </button>

      {validationError && (
        <div className='alert theme-danger d-flex align-items-center'>
          <CircleAlert size='1em' aria-hidden='true' />
          <p>{validationError.message}</p>
        </div>
      )}

      <p className='d-flex align-items-center justify-content-center'>
        Already have an account?{' '}
        <button type='button' className='btn btn-link' onClick={onSwitchToLogin}>
          Login
        </button>
      </p>
    </form>
  );
}
