import { useState, useEffect } from 'react';
import { getCurrentUser, initializeDefaultUsers, User } from './auth';

interface UseUserReturn {
  data: User | null;
  loading: boolean;
  error: string | null;
}

export default function useUser(): UseUserReturn {
  const [data, setData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Initialize default users
        initializeDefaultUsers();
        
        // Get current user
        const user = getCurrentUser();
        setData(user);
      } catch (err) {
        setError('Failed to authenticate user');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return { data, loading, error };
}