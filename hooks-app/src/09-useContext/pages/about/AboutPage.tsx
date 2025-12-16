import { UserContext } from '@/09-useContext/context/UserContext';
import { Button } from '@/components/ui/button';
import { use } from 'react';
import { Link, useNavigate } from 'react-router';

// DISEÑO CONDICIONAL
export const AboutPage = () => {
  const navigation = useNavigate();
  const { isAuthenticated, logout } = use(UserContext);
  const handleLogout = () => {
    logout();
    navigation('/about');
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Pagina sobre mi</h1>
      <hr />

      <div className="flex flex-col gap-2">
        {/* Perfil de usuario si tiene sesion */}
        {isAuthenticated && (
          <Link className="hover:text-blue-500 underline text-2xl" to="/profile">
            Perfil
          </Link>
        )}
        {/* Login logout */}
        {isAuthenticated ? (
          <Button onClick={handleLogout} variant="destructive" className="nt-4">
            Salir
          </Button>
        ) : (
          <Link className="hover:text-blue-500 underline text-2xl" to="/login">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};
