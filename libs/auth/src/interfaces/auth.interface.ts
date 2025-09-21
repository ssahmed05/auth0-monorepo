export interface Auth0User {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture: string;
  nickname: string;
  updated_at: string;
}

export interface Auth0Config {
  domain: string;
  clientId: string;
  clientSecret: string;
  audience: string;
}