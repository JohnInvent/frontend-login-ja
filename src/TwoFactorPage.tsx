import { useState } from 'react';
import axios from 'axios';

export function TwoFactorPage({ username }: { username: string }) {
  const [code, setCode] = useState('');

    interface Verify2FAResponse {
    token: string;
    }

    const handleVerify = async () => {
    try {
        const res = await axios.post<Verify2FAResponse>(
        'http://localhost:8082/auth/verify-2fa',
        { username, code }
        );
        localStorage.setItem('token', res.data.token);
        alert('2FA verificado. Login completo.');
    } catch (err) {
        alert('Código inválido');
    }
    };

  return (
    <div style={{ marginTop: '1rem' }}>
      <h3>Verifica tu código 2FA</h3>
      <input
        placeholder="Código"
        value={code}
        onChange={e => setCode(e.target.value)}
      />
      <button onClick={handleVerify}>Verificar</button>
    </div>
  );
}
