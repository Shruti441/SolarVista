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
        .catch((error) => {
          if (isMounted) {
            localStorage.removeItem('volttera_token');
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
    
    // Use history API instead of location.href to prevent page reload
    window.history.pushState(null, '', '/dashboard/overview');
    window.location.reload();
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
