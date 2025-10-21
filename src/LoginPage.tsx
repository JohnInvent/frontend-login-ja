import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LoginResponse } from './types'; // ajusta la ruta si es necesario

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post<LoginResponse>(
        'http://localhost:8082/auth/login',
        {
          username,
          password,
          otp,
        }
      );


      const { token, requires2FA } = response.data;


      if (requires2FA) {
        setError('Se requiere verificación 2FA');
        return;
      }

      if (token) {
        localStorage.setItem('token', token);
        navigate('/dashboard');
      } else {
        setError('No se recibió token');
      }
    } catch (err) {
      setError('Error de autenticación');
    }
  };

  return (
    <div>
      <h2>Iniciar sesión</h2>
      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="text"
        placeholder="Código OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={handleLogin}>Ingresar</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
