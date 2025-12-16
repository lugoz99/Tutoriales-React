import { createContext, useState, type PropsWithChildren } from 'react';
import { users, type User } from '../data/user-mock.data';

type AuthStatus = 'checking' | 'authenticated' | 'unAuthenticated';

interface UserContextProps {
  authStatus: AuthStatus;
  user: User | null;
  login: (userId: number) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext({} as UserContextProps);

export const UserContextProvider = ({ children }: PropsWithChildren) => {
  // Inicialización directa leyendo localStorage
  const [auth, setAuth] = useState<AuthStatus>(() => {
    const storeUserId = localStorage.getItem('userId');
    if (storeUserId) {
      const user = users.find((u) => u.id === +storeUserId);
      return user ? 'authenticated' : 'unAuthenticated';
    }
    return 'unAuthenticated';
  });

  const [user, setUser] = useState<User | null>(() => {
    const storeUserId = localStorage.getItem('userId');
    if (storeUserId) {
      return users.find((u) => u.id === +storeUserId) || null;
    }
    return null;
  });

  const handleLogin = (userId: number) => {
    const foundUser = users.find((user) => user.id === userId);

    if (!foundUser) {
      console.log(`User not found ${userId}`);
      setUser(null);
      setAuth('unAuthenticated');
      return false;
    }

    setUser(foundUser);
    setAuth('authenticated');
    localStorage.setItem('userId', userId.toString());
    return true;
  };

  const handleLogout = () => {
    setAuth('unAuthenticated');
    setUser(null);
    localStorage.removeItem('userId');
  };

  return (
    <UserContext.Provider
      value={{
        authStatus: auth,
        user: user,
        login: handleLogin,
        logout: handleLogout,
        isAuthenticated: auth === 'authenticated',
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
