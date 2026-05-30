import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingLink } from './entities/tracking-link.entity';
import { TrackingLinksService } from './tracking-links.service';
import { TrackingLinksController } from './tracking-links.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([TrackingLink]),
    UsersModule,
  ],
  controllers: [TrackingLinksController],
  providers: [TrackingLinksService],
  exports: [TrackingLinksService],
})
export class TrackingLinksModule {}
