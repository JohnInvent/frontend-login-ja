import { useAuth } from './hooks/useAuth';

export default function ProfilePage() {
  const user = useAuth();

  return (
    <div>
      <h2>Perfil</h2>
      {user ? (
        <ul>
          <li>ID: {user.sub}</li>
          <li>Usuario: {user.username}</li>
          <li>Email: {user.email}</li>
        </ul>
      ) : (
        <p>No autenticado</p>
      )}
    </div>
  );
}
