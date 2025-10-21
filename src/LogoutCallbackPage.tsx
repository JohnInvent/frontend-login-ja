import React, { useEffect } from 'react';

export default function LogoutCallbackPage() {
  useEffect(() => {
    // Limpiar datos locales
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_profile');

    // Redirigir al home
    window.location.href = '/';
  }, []);

  return <div>Cerrando sesión...</div>;
}
