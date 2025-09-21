import { Injectable } from '@nestjs/common';
import { Auth0Config } from './interfaces/auth.interface';

@Injectable()
export class AuthService {
  private readonly config: Auth0Config;

  constructor() {
    this.config = {
      domain: process.env.AUTH0_DOMAIN || '',
      clientId: process.env.AUTH0_CLIENT_ID || '',
      clientSecret: process.env.AUTH0_CLIENT_SECRET || '',
      audience: process.env.AUTH0_AUDIENCE || '',
    };
  }

  getConfig(): Auth0Config {
    return this.config;
  }

  validateConfig(): boolean {
    return !!(
      this.config.domain &&
      this.config.clientId &&
      this.config.clientSecret &&
      this.config.audience
    );
  }
}