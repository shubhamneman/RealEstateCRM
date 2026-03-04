import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  loading: boolean;
}

type AuthAction =
  | { type: 'LOGIN'; token: string }
  | { type: 'LOGOUT' }
  | { type: 'RESTORE_TOKEN'; token: string | null };

interface AuthContextType extends AuthState {
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true, token: action.token, loading: false };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, token: null, loading: false };
    case 'RESTORE_TOKEN':
      return { ...state, token: action.token, isAuthenticated: !!action.token, loading: false };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    token: null,
    loading: true,
  });

  useEffect(() => {
    const loadToken = async () => {
      const token = await AsyncStorage.getItem('authToken');
      dispatch({ type: 'RESTORE_TOKEN', token });
    };
    loadToken();
  }, []);

  const login = async (token: string) => {
    await AsyncStorage.setItem('authToken', token);
    dispatch({ type: 'LOGIN', token });
  };

  const logout = async () => {
    await AsyncStorage.removeItem('authToken');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
