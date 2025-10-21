import { UserManagerSettings } from 'oidc-client-ts';

const config: UserManagerSettings = {
  authority: 'http://localhost:8082/realms/mi-realm',
  client_id: 'react-app',
  redirect_uri: 'http://localhost:3000/#/callback',
  response_type: 'code',
  scope: 'openid profile email',
  automaticSilentRenew: true,
  loadUserInfo: true,
};

export default config;
