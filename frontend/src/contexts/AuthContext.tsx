import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  clearError: () => void;
  rateLimitInfo: { attempts: number; timeLeft: number } | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Rate limiting storage with 15-minute window to match server
const rateLimitStorage = {
  getAttempts: (): number => {
    const attempts = localStorage.getItem('loginAttempts');
    return attempts ? parseInt(attempts) : 0;
  },
  setAttempts: (attempts: number) => {
    localStorage.setItem('loginAttempts', attempts.toString());
  },
  getLastAttemptTime: (): number => {
    const time = localStorage.getItem('lastAttemptTime');
    return time ? parseInt(time) : 0;
  },
  setLastAttemptTime: (time: number) => {
    localStorage.setItem('lastAttemptTime', time.toString());
  },
  getBlockedUntil: (): number => {
    const time = localStorage.getItem('blockedUntil');
    return time ? parseInt(time) : 0;
  },
  setBlockedUntil: (time: number) => {
    localStorage.setItem('blockedUntil', time.toString());
  },
  clear: () => {
    localStorage.removeItem('loginAttempts');
    localStorage.removeItem('lastAttemptTime');
    localStorage.removeItem('blockedUntil');
  }
};

const storage = {
  setToken: (token: string) => localStorage.setItem('token', token),
  getToken: () => localStorage.getItem('token'),
  setUser: (user: User) => localStorage.setItem('user', JSON.stringify(user)),
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  clear: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    rateLimitStorage.clear();
  }
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rateLimitInfo, setRateLimitInfo] = useState<{ attempts: number; timeLeft: number } | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const clearError = () => {
    setError(null);
    setRateLimitInfo(null);
  };

  const checkRateLimit = (): { allowed: boolean; message: string; timeLeft?: number } => {
    const now = Date.now();
    const blockedUntil = rateLimitStorage.getBlockedUntil();
    
    // Check if we're currently blocked
    if (blockedUntil > now) {
      const timeLeft = Math.ceil((blockedUntil - now) / 1000 / 60); // Convert to minutes
      return { 
        allowed: false, 
        message: `Too many login attempts. Please try again in ${timeLeft} minutes.`,
        timeLeft: timeLeft
      };
    }

    const lastAttemptTime = rateLimitStorage.getLastAttemptTime();
    const attempts = rateLimitStorage.getAttempts();
    
    // Reset attempts if more than 15 minutes have passed (matching server)
    if (now - lastAttemptTime > 15 * 60 * 1000) {
      rateLimitStorage.setAttempts(0);
      rateLimitStorage.setLastAttemptTime(now);
      rateLimitStorage.setBlockedUntil(0);
      return { allowed: true, message: '' };
    }
    
    // Block if 5 or more attempts in 15 minutes
    if (attempts >= 5) {
      const blockTime = now + (15 * 60 * 1000); // Block for 15 minutes
      rateLimitStorage.setBlockedUntil(blockTime);
      return { 
        allowed: false, 
        message: 'Too many login attempts. Please try again in 15 minutes.',
        timeLeft: 15
      };
    }
    
    return { allowed: true, message: '' };
  };

  const updateRateLimit = () => {
    const attempts = rateLimitStorage.getAttempts();
    rateLimitStorage.setAttempts(attempts + 1);
    rateLimitStorage.setLastAttemptTime(Date.now());
  };

  const resetRateLimit = () => {
    rateLimitStorage.clear();
    setRateLimitInfo(null);
  };

  const handleRateLimitError = () => {
    const blockTime = Date.now() + (15 * 60 * 1000);
    rateLimitStorage.setBlockedUntil(blockTime);
    rateLimitStorage.setAttempts(5); // Set to max attempts
    setRateLimitInfo({ attempts: 5, timeLeft: 15 });
  };

  const checkAuth = async () => {
    try {
      const token = storage.getToken();
      const savedUser = storage.getUser();
      
      if (token && savedUser) {
        const response = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          resetRateLimit();
          console.log('✅ Auto-login successful');
        } else {
          console.log('❌ Token invalid, clearing storage');
          storage.clear();
        }
      } else {
        storage.clear();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      storage.clear();
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      clearError();
      console.log('🔄 Starting signup...', { name, email });
      
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      console.log('📨 Response status:', response.status);
      
      const data = await response.json();
      console.log('📨 Response data:', data);

      if (!response.ok) {
        if (response.status === 429) {
          handleRateLimitError();
          setError('Too many attempts. Please try again in 15 minutes.');
        }
        throw new Error(data.message || data.error || `Signup failed with status ${response.status}`);
      }

      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      resetRateLimit();
      
      console.log('✅ Signup successful!', data.user);
      
    } catch (error: any) {
      console.error('🔥 AuthContext signup error:', error);
      setError(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      clearError();
      
      // Check client-side rate limiting first - THIS IS THE FIX
      const rateLimitCheck = checkRateLimit();
      if (!rateLimitCheck.allowed) {
        setError(rateLimitCheck.message);
        if (rateLimitCheck.timeLeft) {
          setRateLimitInfo({ attempts: 5, timeLeft: rateLimitCheck.timeLeft });
        }
        throw new Error(rateLimitCheck.message);
      }

      console.log('🔄 Starting login...', { email });
      
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      console.log('📨 Login response status:', response.status);
      
      const data = await response.json();
      console.log('📨 Login response data:', data);

      if (!response.ok) {
        // Update rate limit on failed attempt
        updateRateLimit();
        
        // Handle specific error cases
        if (response.status === 429) {
          handleRateLimitError();
          const errorMessage = 'Too many login attempts. Please try again in 15 minutes.';
          setError(errorMessage);
          throw new Error(errorMessage);
        }
        
        throw new Error(data.message || data.error || 'Login failed');
      }

      // Success - store data and reset rate limiting
      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      resetRateLimit();
      
      console.log('✅ Login successful!', data.user);
      
    } catch (error: any) {
      console.error('🔥 Login error:', error);
      // Don't set error here again - it's already set above
      throw error; // Re-throw for the component to handle
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    console.log('🚪 Logging out...');
    storage.clear();
    setUser(null);
    clearError();
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    isLoading,
    isAuthenticated: !!user,
    error,
    clearError,
    rateLimitInfo,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};