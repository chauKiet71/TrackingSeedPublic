import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(employeeCode: string, pass: string) {
    const user = await this.usersService.findByEmployeeCode(employeeCode);
    if (!user) {
      throw new UnauthorizedException('Mã nhân viên không tồn tại');
    }

    const isMatch = await bcrypt.compare(pass, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Mật khẩu không chính xác');
    }

    const payload = { sub: user.id, employeeCode: user.employeeCode, fullName: user.fullName, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        employeeCode: user.employeeCode,
        fullName: user.fullName,
        role: user.role,
      }
    };
  }
}
