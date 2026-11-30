import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Table from '../components/content/Table';
import type { TableColumn, TableRow } from '../components/content/Table';
import ErrorScreen from '../components/layout/ErrorScreen';
import LoadingScreen from '../components/layout/LoadingScreen';
import { fetchAllUsers } from '../services/userApi';
import type { User } from '../types/user';

const USER_TABLE_COLUMNS: TableColumn[] = [
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email Address' },
];

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    let isCancelled = false;

    async function loadUsers() {
      try {
        const fetchedUsers = await fetchAllUsers();

        if (!isCancelled) {
          setUsers(fetchedUsers);
        }
      } catch (error) {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error ? error.message : 'Something went wrong'
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      isCancelled = true;
    };
  }, []);

  const userTableRows: TableRow[] = users.map((user) => ({
    id: user.id,
    username: user.username,
    email: user.email,
  }));

  if (isLoading) {
    return <LoadingScreen message='Loading users table...' />;
  }

  if (errorMessage) {
    return <ErrorScreen message={errorMessage} />;
  }

  return (
    <div className='2xl:container'>
      <h2>Users</h2>

      <Table
        columns={USER_TABLE_COLUMNS}
        rows={userTableRows}
        onRowClick={(selectedRow) => navigate(`/users/${selectedRow.id}`)}
      />
    </div>
  );
}
