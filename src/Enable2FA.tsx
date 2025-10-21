import { useState } from 'react';
import axios from 'axios';

interface Enable2FAResponse {
  qrCode: string;
}

export function Enable2FA({ username }: { username: string }) {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleEnable2FA = async () => {
    setLoading(true);
    try {
      const res = await axios.post<Enable2FAResponse>(
        'http://localhost:8082/auth/enable-2fa',
        { username }
      );
      setQrCode(res.data.qrCode);
    } catch (err) {
      alert('Error al generar QR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '1rem' }}>
      <h3>Activar doble factor</h3>
      <button onClick={handleEnable2FA} disabled={loading}>
        {loading ? 'Generando...' : 'Generar QR'}
      </button>

      {qrCode && (
        <div style={{ marginTop: '1rem' }}>
          <p>Escanea este código con tu app de autenticación:</p>
          <img src={qrCode} alt="QR para 2FA" style={{ width: 200, height: 200 }} />
        </div>
      )}
    </div>
  );
}
