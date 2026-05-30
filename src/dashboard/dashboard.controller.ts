import { Controller, Get, UseGuards, Res, Req } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { Response } from 'express';
import { join } from 'path';

@Controller()
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('dashboard')
  @UseGuards(JwtAuthGuard)
  showDashboard(@Res() res: Response) {
    return res.sendFile(join(process.cwd(), 'public', 'dashboard.html'));
  }

  @Get('api/dashboard/submissions')
  @UseGuards(JwtAuthGuard)
  async getSubmissions(@Req() req: any) {
    const data = await this.dashboardService.getSubmissionsData(req.user.id, req.user.role);
    return { success: true, data };
  }

  @Get('api/dashboard/stats')
  @UseGuards(JwtAuthGuard)
  async getStats(@Req() req: any) {
    const data = await this.dashboardService.getSummaryStats(req.user.id, req.user.role);
    return { success: true, data };
  }
}
