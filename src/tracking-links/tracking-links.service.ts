import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TrackingLink } from './entities/tracking-link.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class TrackingLinksService {
  constructor(
    @InjectRepository(TrackingLink)
    private readonly trackingLinkRepository: Repository<TrackingLink>,
    private readonly usersService: UsersService,
  ) {}

  async create(employeeId: number, linkCode: string, driveUrl: string): Promise<TrackingLink> {
    const existing = await this.trackingLinkRepository.findOne({
      where: { employeeId, linkCode },
    });

    if (existing) {
      throw new ConflictException('Mã đường dẫn đã tồn tại cho nhân viên này');
    }

    const newLink = this.trackingLinkRepository.create({
      employeeId,
      linkCode: linkCode.trim(),
      driveUrl: driveUrl.trim(),
      pageViews: 0,
      downloadClicks: 0,
    });

    return this.trackingLinkRepository.save(newLink);
  }

  async findAllByEmployee(employeeId: number): Promise<any[]> {
    const links = await this.trackingLinkRepository.find({
      where: { employeeId },
      relations: {
        employee: true,
      },
      order: { createdAt: 'DESC' },
    });
    return links.map(link => ({
      id: link.id,
      linkCode: link.linkCode,
      driveUrl: link.driveUrl,
      pageViews: link.pageViews,
      downloadClicks: link.downloadClicks,
      employeeId: link.employeeId,
      employeeCode: link.employee?.employeeCode || '',
      createdAt: link.createdAt,
    }));
  }

  async findByEmployeeAndLinkCode(employeeCode: string, linkCode: string): Promise<TrackingLink> {
    const user = await this.usersService.findByEmployeeCode(employeeCode);
    if (!user) {
      throw new NotFoundException('Nhân viên không tồn tại');
    }

    const link = await this.trackingLinkRepository.findOne({
      where: { employeeId: user.id, linkCode },
      relations: {
        employee: true,
      },
    });

    if (!link) {
      throw new NotFoundException('Đường dẫn không tồn tại');
    }

    return link;
  }

  async incrementPageViews(id: number): Promise<void> {
    await this.trackingLinkRepository.increment({ id }, 'pageViews', 1);
  }

  async incrementDownloadClicks(id: number): Promise<void> {
    await this.trackingLinkRepository.increment({ id }, 'downloadClicks', 1);
  }

  async delete(employeeId: number, linkId: number): Promise<void> {
    const link = await this.trackingLinkRepository.findOne({
      where: { id: linkId, employeeId },
    });

    if (!link) {
      throw new NotFoundException('Đường dẫn không tồn tại hoặc bạn không có quyền xóa');
    }

    await this.trackingLinkRepository.remove(link);
  }
}
