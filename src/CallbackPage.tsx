import React, { useEffect } from 'react';
import { UserManager } from 'oidc-client-ts';
import config from './authConfig';

const userManager = new UserManager(config);

export default function CallbackPage() {
  useEffect(() => {
    userManager.signinRedirectCallback().then(user => {
      localStorage.setItem('access_token', user.access_token);
      localStorage.setItem('user_profile', JSON.stringify(user.profile));
      window.location.href = '/';
    });
  }, []);

  return <div>Procesando login...</div>;
}
