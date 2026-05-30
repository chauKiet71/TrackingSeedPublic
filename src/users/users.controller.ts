import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req, ForbiddenException, HttpCode, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  private checkAdmin(req: any) {
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('Chỉ tài khoản Admin mới có quyền thực hiện hành động này.');
    }
  }

  @Get()
  async findAll(@Req() req: any) {
    this.checkAdmin(req);
    const users = await this.usersService.findAll();
    return users.map(user => ({
      id: user.id,
      fullName: user.fullName,
      employeeCode: user.employeeCode,
      role: user.role,
      createdAt: user.createdAt,
    }));
  }

  @Post()
  async create(
    @Req() req: any,
    @Body() body: { fullName: string; employeeCode: string; passwordPlain: string; role?: string },
  ) {
    this.checkAdmin(req);
    const user = await this.usersService.createEmployee(
      body.fullName,
      body.employeeCode,
      body.passwordPlain,
      body.role || 'employee',
    );
    return {
      success: true,
      user: {
        id: user.id,
        fullName: user.fullName,
        employeeCode: user.employeeCode,
        role: user.role,
      },
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    this.checkAdmin(req);
    await this.usersService.delete(id);
    return { success: true };
  }
}
