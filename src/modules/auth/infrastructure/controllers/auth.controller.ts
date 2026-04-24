import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from '../../auth.service';
import { JwtRefreshGuard } from 'src/common/guards/jwt-refresh.guard';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Post('refresh')
  @UseGuards(JwtRefreshGuard)
  refresh(
    @Request()
    req: {
      user: { userId: string };
      body: { refreshToken: string };
    },
  ) {
    const user = req.user;
    const refreshToken = req.body.refreshToken;

    return this.authService.refreshToken(user.userId, refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  logout(
    @Request()
    req: {
      user: { id?: string; userId: string };
    },
  ) {
    return this.authService.logout(req.user.id || req.user.userId);
  }
}
