// src/hooks/useAuth.ts
import { jwtDecode } from 'jwt-decode'; // ✅ correcto


interface TokenPayload {
  sub: number;
  username: string;
  email: string;
  exp: number;
}

export function useAuth(): TokenPayload | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const decoded = jwtDecode<TokenPayload>(token); // ✅ correcto


    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp < now) {
      localStorage.removeItem('token');
      return null;
    }

    return decoded;
  } catch (err) {
    console.error('Error al decodificar token:', err);
    return null;
  }
}
