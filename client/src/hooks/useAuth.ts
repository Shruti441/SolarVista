import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/queryClient';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const token = localStorage.getItem('volttera_token');
    if (token) {
      // Verify token and get user data
      apiRequest('GET', '/api/auth/me', undefined, { 
        Authorization: `Bearer ${token}` 
      })
        .then(async (res) => {
          const userData = await res.json();
          if (isMounted) {
            setUser(userData);
          }
        })
        .catch(async (error) => {
          if (isMounted) {
            // Only remove token on authentication errors, not server errors
            try {
              const errorResponse = await error;
              if (errorResponse?.status === 401 || errorResponse?.status === 403) {
                localStorage.removeItem('volttera_token');
              }
            } catch {
              // If we can't parse the error, assume it's an auth error
              localStorage.removeItem('volttera_token');
            }
            setUser(null);
          }
        })
        .finally(() => {
          if (isMounted) {
            setIsLoading(false);
          }
        });
    } else {
      if (isMounted) {
        setIsLoading(false);
      }
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const res = await apiRequest('POST', '/api/auth/login', { email, password });
    const data = await res.json();
    
    localStorage.setItem('volttera_token', data.token);
    setUser(data.user);
    
    // Navigate directly without reload
    window.location.href = '/dashboard/overview';
  };

  const logout = () => {
    localStorage.removeItem('volttera_token');
    setUser(null);
    window.location.href = '/';
  };

  return {
    user,
    isLoading,
    login,
    logout
  };
}
