import { Body, Controller, Get, Param, Put, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from './roles.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtGuard } from 'src/jwt/jwt.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }
  @UseGuards(JwtGuard)
  @Roles(Role.ADMIN)
  @Get('stats')
  async getStats() {
    const total = await this.usersService.countAll();
    const newThisMonth = await this.usersService.countNewThisMonth();
    return { total, newThisMonth };
  }
  @UseGuards(JwtGuard)
  @Roles(Role.ADMIN)
  @Get()
  findAll() {
    return this.usersService.findAll();
  }
  @UseGuards(JwtGuard)
  @Roles(Role.ADMIN)
  @Put(':id')
  update(@Param('id') id: number, @Body() updateData: any) {
    return this.usersService.updatebyId(+id, updateData);
  }
}

