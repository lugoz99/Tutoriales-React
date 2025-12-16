import { use, type JSX } from 'react';
import { UserContext } from '../context/UserContext';
import { Navigate } from 'react-router';

interface Props {
  element: JSX.Element; // React.Node
}

export const PrivateRoute = ({ element }: Props) => {
  const { authStatus } = use(UserContext);
  if (authStatus === 'checking') {
    return <div>Loading ...</div>;
  }

  if (authStatus === 'authenticated') {
    return element;
  }

  return <Navigate to="/login" replace />;
  // replace para que no cree una entrada en el historia del navegador
};
