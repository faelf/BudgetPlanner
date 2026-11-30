import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import ErrorScreen from '../components/layout/ErrorScreen';
import LoadingScreen from '../components/layout/LoadingScreen';
import Modal from '../components/layout/Modal';
import { useCurrentUser } from '../context/currentUserContext';
import { useToast } from '../context/toastContext';
import {
  deleteUserById,
  fetchUserById,
  updateUserById,
} from '../services/userApi';
import type { FieldValidationError, User } from '../types/user';

export default function UserDetails() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const { currentUser, setCurrentUser } = useCurrentUser();
  const { showToast } = useToast();

  const [loadedUser, setLoadedUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(Boolean(userId));
  const [loadErrorMessage, setLoadErrorMessage] = useState<string | null>(
    userId ? null : 'User not found.'
  );
  const [isSavingPersonalInfo, setIsSavingPersonalInfo] = useState(false);
  const [saveError, setSaveError] = useState<FieldValidationError | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!userId) {
      return;
    }

    let isCancelled = false;
    const targetUserId = userId;

    async function loadUserDetails() {
      try {
        const fetchedUser = await fetchUserById(targetUserId);

        if (!isCancelled) {
          setLoadedUser(fetchedUser);
          setUsername(fetchedUser.username);
          setEmail(fetchedUser.email);
        }
      } catch (error) {
        if (!isCancelled) {
          setLoadErrorMessage(
            error instanceof Error ? error.message : 'Something went wrong'
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadUserDetails();

    return () => {
      isCancelled = true;
    };
  }, [userId]);

  async function handleSavePersonalInfo(
    event: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    if (!userId) {
      return;
    }

    setIsSavingPersonalInfo(true);
    setSaveError(null);

    try {
      const updateResult = await updateUserById(userId, { username, email });

      if (!updateResult.ok) {
        setSaveError(updateResult.error);
        showToast({
          title: 'Update failed',
          message: updateResult.error.message,
          lapsed: 'Just now',
          themeVariant: 'danger',
        });
        return;
      }

      setLoadedUser(updateResult.user);
      setUsername(updateResult.user.username);
      setEmail(updateResult.user.email);

      if (currentUser && updateResult.user.id === currentUser.id) {
        setCurrentUser(updateResult.user);
      }

      showToast({
        title: 'User updated',
        message: 'User details updated successfully.',
        lapsed: 'Just now',
        themeVariant: 'success',
      });
    } catch {
      const connectionError: FieldValidationError = {
        field: 'form',
        message: 'Unable to connect to the server',
      };
      setSaveError(connectionError);
      showToast({
        title: 'Update failed',
        message: connectionError.message,
        lapsed: 'Just now',
        themeVariant: 'danger',
      });
    } finally {
      setIsSavingPersonalInfo(false);
    }
  }

  async function handleDeleteUser() {
    if (!userId) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteUserById(userId);

      showToast({
        title: 'User deleted',
        message: `${loadedUser?.username ?? 'User'} was deleted successfully.`,
        lapsed: 'Just now',
        themeVariant: 'success',
      });

      if (currentUser && userId === currentUser.id) {
        setCurrentUser(null);
        navigate('/auth', { replace: true });
        return;
      }

      navigate('/users', { replace: true });
    } catch (error) {
      showToast({
        title: 'Delete failed',
        message:
          error instanceof Error ? error.message : 'Something went wrong',
        lapsed: 'Just now',
        themeVariant: 'danger',
      });
      setIsDeleting(false);
    }
  }

  function handleUsernameChange(event: React.ChangeEvent<HTMLInputElement>) {
    setUsername(event.target.value);

    if (saveError?.field === 'username' || saveError?.field === 'form') {
      setSaveError(null);
    }
  }

  function handleEmailChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);

    if (saveError?.field === 'email' || saveError?.field === 'form') {
      setSaveError(null);
    }
  }

  function handleResetPersonalInfo() {
    setUsername(loadedUser?.username ?? '');
    setEmail(loadedUser?.email ?? '');
    setSaveError(null);
  }

  if (isLoading) {
    return <LoadingScreen message='Loading user...' />;
  }

  if (loadErrorMessage) {
    return <ErrorScreen message={loadErrorMessage} />;
  }

  const hasPersonalInfoChanges =
    username !== (loadedUser?.username ?? '') ||
    email !== (loadedUser?.email ?? '');
  const isUsernameInvalid = saveError?.field === 'username';
  const isEmailInvalid = saveError?.field === 'email';

  return (
    <div className='2xl:container'>
      <div className='d-flex justify-content-between align-items-center mb-5'>
        <div>
          <h2>User Details</h2>
          <p className='text-secondary mb-0'>Manage user information</p>
        </div>

        <Modal
          dialogId='deleteUserDialog'
          themeVariant='danger'
          triggerLabel={
            <>
              <i className='bi bi-trash'></i>Delete User
            </>
          }
          title='Delete user'
          message='This will permanently delete this user. This cannot be undone.'
          footerActions={
            <button
              type='button'
              className='theme-danger btn-solid'
              onClick={handleDeleteUser}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          }
        />
      </div>

      <div className='accordion accordion-gap'>
        <details className='accordion-item' name='user-detail-section' open>
          <summary className='accordion-header'>
            <span className='bi bi-box-arrow-in-right me-3'></span>Login
            Information
            <svg
              className='accordion-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 16 16'
            >
              <path d='m2 5 6 6 6-6' />
            </svg>
          </summary>
          <div className='accordion-body'>
            <form className='row' onSubmit={handleSavePersonalInfo}>
              <div className='form-field col-6 mb-5'>
                <label htmlFor='username' className='form-label'>
                  Username
                </label>
                <input
                  type='text'
                  className={`form-control${isUsernameInvalid ? ' is-invalid' : ''}`}
                  id='username'
                  placeholder='Enter username'
                  value={username}
                  onChange={handleUsernameChange}
                />
              </div>

              <div className='form-field col-6 mb-5'>
                <label htmlFor='email' className='form-label'>
                  Email Address
                </label>
                <input
                  type='email'
                  className={`form-control${isEmailInvalid ? ' is-invalid' : ''}`}
                  id='email'
                  placeholder='Enter email address'
                  value={email}
                  onChange={handleEmailChange}
                />
              </div>

              <div className='d-flex justify-content-end gap-3'>
                <button
                  type='button'
                  className='theme-secondary btn-outline'
                  onClick={handleResetPersonalInfo}
                  disabled={isSavingPersonalInfo || !hasPersonalInfoChanges}
                >
                  <i className='bi bi-arrow-counterclockwise'></i>
                  Reset
                </button>
                <button
                  type='submit'
                  className='theme-primary btn-solid'
                  disabled={isSavingPersonalInfo || !hasPersonalInfoChanges}
                >
                  <i className='bi bi-floppy'></i>
                  {isSavingPersonalInfo ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </details>

        <details className='accordion-item' name='user-detail-section'>
          <summary className='accordion-header'>
            <span className='bi bi-key me-3'></span>Update Password
            <svg
              className='accordion-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 16 16'
            >
              <path d='m2 5 6 6 6-6' />
            </svg>
          </summary>
          <div className='accordion-body'>
            <form className='row'>
              <div className='form-field col-6 mb-5'>
                <label htmlFor='newPassword' className='form-label'>
                  New Password
                </label>
                <input
                  type='password'
                  className='form-control'
                  id='newPassword'
                  placeholder='Enter new password'
                  autoComplete='new-password'
                />
              </div>

              <div className='form-field col-6 mb-5'>
                <label htmlFor='confirmPassword' className='form-label'>
                  Confirm New Password
                </label>
                <input
                  type='password'
                  className='form-control'
                  id='confirmPassword'
                  placeholder='Confirm new password'
                  autoComplete='new-password'
                />
              </div>

              <div className='d-flex justify-content-end gap-3 mt-auto'>
                <button type='submit' className='theme-primary btn-solid'>
                  <i className='bi bi-floppy'></i>
                  Save
                </button>
              </div>
            </form>
          </div>
        </details>
      </div>
    </div>
  );
}
