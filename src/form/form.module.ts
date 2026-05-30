import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FormSubmission } from './entities/form-submission.entity';
import { FormService } from './form.service';
import { FormController } from './form.controller';
import { TrackingLinksModule } from '../tracking-links/tracking-links.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([FormSubmission]),
    TrackingLinksModule,
  ],
  controllers: [FormController],
  providers: [FormService],
})
export class FormModule {}
