export type Session = {
  expires: Date;
  sessionToken: string;
  userId: string;
};

export type Account = {
  access_token: string;
  expires_at: number;
  id_token: string;
  provider: string;
  providerAccountId: string;
  scope: string;
  token_type: string;
  type: string;
  userId: string;
};
