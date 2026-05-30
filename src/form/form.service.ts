import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormSubmission } from './entities/form-submission.entity';
import { TrackingLinksService } from '../tracking-links/tracking-links.service';

@Injectable()
export class FormService {
  constructor(
    @InjectRepository(FormSubmission)
    private readonly submissionRepository: Repository<FormSubmission>,
    private readonly trackingLinksService: TrackingLinksService,
  ) {}

  async submit(
    employeeCode: string,
    linkCode: string,
    data: { fullName: string; phone: string; studiedChinese: boolean },
  ): Promise<{ driveUrl: string }> {
    // 1. Find the tracking link (this throws 404 if not found)
    const link = await this.trackingLinksService.findByEmployeeAndLinkCode(employeeCode, linkCode);

    // 2. Create and save form submission
    const submission = this.submissionRepository.create({
      fullName: data.fullName.trim(),
      phone: data.phone.trim(),
      studiedChinese: data.studiedChinese,
      trackingLinkId: link.id,
    });
    await this.submissionRepository.save(submission);

    // 3. Increment download click count
    await this.trackingLinksService.incrementDownloadClicks(link.id);

    // 4. Return the Google Drive download URL
    return { driveUrl: link.driveUrl };
  }
}
