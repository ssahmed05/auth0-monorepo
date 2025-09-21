import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiService } from './api.service';
import { AuthGuard, User } from '@app/auth';
import { Auth0User } from '@app/auth';

@Controller()
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  getHello(): string {
    return this.apiService.getHello();
  }

  @Get('protected')
  @UseGuards(AuthGuard)
  getProtected(@User() user: Auth0User) {
    return {
      message: 'This is a protected route',
      user: {
        id: user.sub,
        email: user.email,
        name: user.name,
      },
    };
  }

  @Get('public')
  getPublic() {
    return {
      message: 'This is a public route',
    };
  }
}
