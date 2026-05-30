import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormSubmission } from '../form/entities/form-submission.entity';
import { TrackingLink } from '../tracking-links/entities/tracking-link.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(FormSubmission)
    private readonly submissionRepository: Repository<FormSubmission>,
    @InjectRepository(TrackingLink)
    private readonly trackingLinkRepository: Repository<TrackingLink>,
  ) {}

  async getSubmissionsData(employeeId: number, role: string) {
    const isMainAdmin = role === 'admin';
    
    const submissions = await this.submissionRepository.find({
      where: isMainAdmin ? {} : {
        trackingLink: {
          employeeId: employeeId,
        },
      },
      relations: {
        trackingLink: {
          employee: true,
        },
      },
      order: { createdAt: 'DESC' },
    });

    return submissions.map(sub => ({
      id: sub.id,
      fullName: sub.fullName,
      phone: sub.phone,
      studiedChinese: sub.studiedChinese ? 'Có' : 'Chưa',
      trackingUrl: `/tai-lieu/${sub.trackingLink.employee.employeeCode}/${sub.trackingLink.linkCode}`,
      linkCode: sub.trackingLink.linkCode,
      driveUrl: sub.trackingLink.driveUrl,
      employeeCode: sub.trackingLink.employee.employeeCode,
      employeeName: sub.trackingLink.employee.fullName,
      createdAt: sub.createdAt,
    }));
  }

  async getSummaryStats(employeeId: number, role: string) {
    const isMainAdmin = role === 'admin';
    
    const totalSubmissions = await this.submissionRepository.count({
      where: isMainAdmin ? {} : {
        trackingLink: {
          employeeId: employeeId,
        },
      },
    });
    
    const links = await this.trackingLinkRepository.find({
      where: isMainAdmin ? {} : { employeeId },
    });
    
    let totalPageViews = 0;
    let totalDownloads = 0;
    
    links.forEach(link => {
      totalPageViews += link.pageViews;
      totalDownloads += link.downloadClicks;
    });

    return {
      totalSubmissions,
      totalPageViews,
      totalDownloads,
      conversionRate: totalPageViews > 0 ? ((totalDownloads / totalPageViews) * 100).toFixed(1) + '%' : '0%',
    };
  }
}
