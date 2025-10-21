import { useAuth } from "./hooks/useAuth";

export default function Navbar() {
  const user = useAuth();

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <nav style={{ padding: '1rem', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
      <span>
        {user ? `Bienvenido, ${user.username}` : 'No autenticado'}
      </span>
      {user && <button onClick={handleLogout}>Cerrar sesión</button>}
    </nav>
  );
}
