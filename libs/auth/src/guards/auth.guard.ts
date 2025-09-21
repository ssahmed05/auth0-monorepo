import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { expressjwt } from 'express-jwt';
import { GetVerificationKey, expressJwtSecret } from 'jwks-rsa';
import { AuthService } from '../auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const config = this.authService.getConfig();

    if (!this.authService.validateConfig()) {
      throw new UnauthorizedException('Auth0 configuration is incomplete');
    }

    return new Promise((resolve, reject) => {
      const checkJwt = expressjwt({
        secret: expressJwtSecret({
          cache: true,
          rateLimit: true,
          jwksRequestsPerMinute: 5,
          jwksUri: `https://${config.domain}/.well-known/jwks.json`,
        }) as GetVerificationKey,
        audience: config.audience,
        issuer: `https://${config.domain}/`,
        algorithms: ['RS256'],
      });

      checkJwt(request, response, (err) => {
        if (err) {
          reject(new UnauthorizedException('Invalid token'));
        } else {
          resolve(true);
        }
      });
    });
  }
}