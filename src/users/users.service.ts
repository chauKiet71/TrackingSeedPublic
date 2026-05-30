import { Injectable, OnModuleInit, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    // Seed default admin if not exists
    const count = await this.userRepository.count();
    if (count === 0) {
      const defaultPassword = '123';
      const salt = await bcrypt.genSalt();
      const passwordHash = await bcrypt.hash(defaultPassword, salt);

      const user = this.userRepository.create({
        employeeCode: 'n001',
        fullName: 'Nguyễn Văn A',
        passwordHash: passwordHash,
        role: 'admin', // Seeding as admin to manage employees
      });
      await this.userRepository.save(user);
      console.log('Seeded default admin: username "n001", password "123"');
    }
  }

  async findByEmployeeCode(employeeCode: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { employeeCode } });
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async createEmployee(fullName: string, employeeCode: string, passwordPlain: string, role = 'employee'): Promise<User> {
    const existing = await this.findByEmployeeCode(employeeCode.trim());
    if (existing) {
      throw new ConflictException('Mã nhân viên đã tồn tại');
    }

    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(passwordPlain, salt);

    const user = this.userRepository.create({
      fullName: fullName.trim(),
      employeeCode: employeeCode.trim(),
      passwordHash,
      role,
    });
    return this.userRepository.save(user);
  }

  async delete(id: number): Promise<void> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('Nhân viên không tồn tại');
    }
    // Prevent deleting the default admin
    if (user.employeeCode === 'n001') {
      throw new ConflictException('Không thể xóa tài khoản admin mặc định');
    }
    await this.userRepository.remove(user);
  }
}
