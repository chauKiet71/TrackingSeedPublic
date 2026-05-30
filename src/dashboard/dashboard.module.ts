import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { FormSubmission } from '../form/entities/form-submission.entity';
import { TrackingLink } from '../tracking-links/entities/tracking-link.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FormSubmission, TrackingLink]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
