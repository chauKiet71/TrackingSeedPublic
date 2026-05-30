import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req, HttpCode, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { TrackingLinksService } from './tracking-links.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/links')
@UseGuards(JwtAuthGuard)
export class TrackingLinksController {
  constructor(private readonly trackingLinksService: TrackingLinksService) {}

  @Post()
  async create(
    @Req() req: any,
    @Body() body: { linkCode: string; driveUrl: string },
  ) {
    const employeeId = req.user.id;
    return this.trackingLinksService.create(employeeId, body.linkCode, body.driveUrl);
  }

  @Get()
  async findAll(@Req() req: any) {
    const employeeId = req.user.id;
    return this.trackingLinksService.findAllByEmployee(employeeId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const employeeId = req.user.id;
    await this.trackingLinksService.delete(employeeId, id);
    return { success: true };
  }
}
