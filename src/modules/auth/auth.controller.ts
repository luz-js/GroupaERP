import { Body, Controller, Post } from '@nestjs/common';
import { ApiResponse } from '../../common/http/api-response';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() payload: LoginDto): Promise<ApiResponse<{ token: string }>> {
    return this.authService.login(payload);
  }
}

