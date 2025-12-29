import { Controller, Post, Body, NotFoundException, Param, Get, Req, UseGuards, Patch } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/users.entity';
import { JwtGuard } from 'src/jwt/jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly usersService: UsersService) { }

  @Post('register')
  async register(
    @Body('username') username: string,
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authService.register(username, email, password);
  }

  @Post('login')
  async login(
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authService.login(email, password);
  }
  @UseGuards(JwtGuard)
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Omit<User, 'password'>> {
    const user = await this.usersService.findById(Number(id));
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    const { password, ...result } = user;
    return result;
  }
  @UseGuards(JwtGuard)
  @Patch(':id/password')
  async resetPassword(
    @Param('id') id: string,
    @Body('password') password: string,
  ): Promise<{ message: string }> {
    const user = await this.usersService.findById(Number(id));
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    await this.authService.updatePassword(user, password);
    return { message: 'Password changed successfully' };
  }
}

