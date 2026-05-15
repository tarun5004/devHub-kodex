const AccountSelect = {
  lastLoginAt: true,
};

const AccountCredentialsSelect = {
  password: true,
  refreshToken: true,
  refreshTokenExpiresAt: true,
  tokenVersion: true,
};

const AccountAuthSelect = {
  tokenVersion: true,
  refreshTokenExpiresAt: true,
};

export { AccountSelect, AccountCredentialsSelect, AccountAuthSelect };
