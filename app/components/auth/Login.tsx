import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { loginUser } from '../../services/authApi';
import type { LoginCredentials } from '../../types/user';

interface LoginProps {
  onSwitchToRegister: () => void;
}

export default function Login({ onSwitchToRegister }: LoginProps) {
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: '',
  });

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setCredentials((previousCredentials) => ({
      ...previousCredentials,
      [name]: value,
    }));

    setErrorMessage(null);
  }

  async function handleFormSubmit(
    event: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    try {
      const loginResult = await loginUser(credentials);

      if (!loginResult.ok) {
        setErrorMessage(loginResult.errorMessage);
        return;
      }

      navigate('/dashboard');
    } catch {
      setErrorMessage('Unable to connect to the server');
    }
  }

  return (
    <form
      className='form-grid bg-1 shadow-lg'
      onSubmit={handleFormSubmit}
      autoComplete='on'
    >
      <h2 className='m-0'>Login</h2>

      <label className='form-control form-adorn'>
        <div className='form-adorn-icon' aria-hidden='true'>
          <i className='bi bi-person-fill'></i>
        </div>
        <input
          className='form-ghost'
          type='text'
          name='username'
          id='username-input'
          placeholder='Enter your username'
          autoComplete='username'
          value={credentials.username}
          onChange={handleInputChange}
        />
      </label>

      <label className='form-control form-adorn'>
        <div className='form-adorn-icon' aria-hidden='true'>
          <i className='bi bi-key-fill'></i>
        </div>
        <input
          className='form-ghost'
          type='password'
          name='password'
          id='password-input'
          placeholder='Enter your password'
          autoComplete='current-password'
          value={credentials.password}
          onChange={handleInputChange}
        />
      </label>

      <button
        type='submit'
        className='theme-inverse btn-solid btn-styled w-100'
      >
        Login
      </button>

      {errorMessage && (
        <div className='alert theme-danger d-flex align-items-center'>
          <i className='bi bi-exclamation-circle-fill'></i>
          <p>{errorMessage}</p>
        </div>
      )}

      <p className='d-flex align-items-center justify-content-center'>
        Don&apos;t have an account?{' '}
        <button
          type='button'
          className='btn btn-link'
          onClick={onSwitchToRegister}
        >
          Register
        </button>
      </p>
    </form>
  );
}
