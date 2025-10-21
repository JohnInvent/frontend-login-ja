import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginResponse } from './types';

export default function Verify2FAPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const username = localStorage.getItem('pendingUsername');

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await axios.post<LoginResponse>('http://localhost:8082/auth/verify-2fa', {
        username,
        code,
        });


      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        localStorage.removeItem('pendingUsername');
        alert('2FA verificado');
        navigate('/dashboard');
      } else {
        alert('Código inválido');
      }
    } catch (err) {
      console.error('Error en verificación:', err);
      alert('Error al verificar 2FA');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Verificación 2FA</h2>
      <input
        value={code}
        onChange={e => setCode(e.target.value)}
        placeholder="Código 2FA"
        disabled={loading}
      />
      <button onClick={handleVerify} disabled={loading}>
        {loading ? 'Verificando...' : 'Verificar'}
      </button>
    </div>
  );
}
