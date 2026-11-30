import { Link, NavLink, useNavigate } from 'react-router-dom';

import { logoutUser } from '../../services/authApi';
import type { User } from '../../types/user';
import ThemeMenu from './ThemeMenu';

interface HeaderProps {
  currentUser: User | null;
}

export default function Header({ currentUser }: HeaderProps) {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logoutUser();
      navigate('/auth');
    } catch {
      console.error('Logout failed');
    }
  }

  const brandHeadingClassName = currentUser ? 'navbar-brand d-none md:d-block m-0' : 'navbar-brand m-0';

  return (
    <header className='navbar md:navbar-expand bg-1 fg-2 mb-5 bg-transparent'>
      <div className='2xl:container'>
        <h1 className={brandHeadingClassName}>Budget Planner</h1>

        {currentUser && (
          <button
            className='btn-icon navbar-toggler'
            type='button'
            data-bs-toggle='drawer'
            data-bs-target='#navbarNav'
            aria-controls='navbarNav'
            aria-expanded='false'
            aria-label='Toggle navigation'
            >
            <span className='navbar-toggler-icon' aria-hidden='true'></span>
          </button>
        )}

        <dialog className='drawer drawer-start' tabIndex={-1} id='navbarNav' aria-labelledby='navbarNavLabel'>
          <div className='drawer-header'>
            <h1 className='drawer-title' id='navbarNavLabel'>Budget Planner</h1>
            <button type='button' className='btn-close' data-bs-dismiss='drawer' aria-label='Close' ></button>
          </div>

          <div className='drawer-body'>
            <ul className='navbar-nav md:mx-auto'>
              {currentUser && (
                <>
                  <li className='nav-item'>
                    <NavLink className='nav-link' to='/dashboard'>Dashboard</NavLink>
                  </li>
                  <li className='nav-item'>
                    <button className='nav-link' type='button' data-bs-toggle='menu' data-bs-placement='bottom' aria-expanded='false' >
                      Admin<i className='bi bi-chevron-down fs-xs'></i>
                    </button>
                    <div className='menu menu-translucent'>
                      <Link className='menu-item' to='/users'>
                        <i className='bi bi-people-fill'></i>
                        <span className='menu-item-content'>
                          Users
                          <small className='menu-item-description'>
                            Manage users details
                          </small>
                        </span>
                      </Link>
                    </div>
                  </li>
                </>
              )}
            </ul>
          </div>
        </dialog>

        {currentUser ? (
          <>
            <button
              className='theme-inverse btn-text rounded-pill'
              type='button'
              data-bs-toggle='menu'
              data-bs-placement='bottom-end'
              aria-expanded='false'
            >
              {currentUser.username || 'username'}
              <span className='avatar avatar-xs'>
                <img
                  className='avatar-img'
                  src='https://i.pravatar.cc/150?u=rafael'
                  alt='User avatar'
                />
              </span>
            </button>

            <div className='menu menu-translucent'>
              <Link className='menu-item' to='/profile'>
                <i className='bi bi-person-circle'></i>
                <span className='menu-item-content'>
                  Profile
                  <small className='menu-item-description'>
                    Edit your personal information
                  </small>
                </span>
              </Link>
              <ThemeMenu variant='menuItem' />
              <hr className='menu-divider' />
              <button
                className='menu-item theme-danger'
                type='button'
                onClick={handleLogout}
              >
                <i className='bi bi-box-arrow-right'></i>
                <span className='menu-item-content'>
                  Log out
                  <small className='menu-item-description'>End session</small>
                </span>
              </button>
            </div>
          </>
        ) : (
          <ThemeMenu variant='button' />
        )}
      </div>
    </header>
  );
}
