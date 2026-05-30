import { Controller, Get, Post, Body, Param, Res, HttpStatus } from '@nestjs/common';
import { FormService } from './form.service';
import { TrackingLinksService } from '../tracking-links/tracking-links.service';
import type { Response } from 'express';
import { join } from 'path';

@Controller()
export class FormController {
  constructor(
    private readonly formService: FormService,
    private readonly trackingLinksService: TrackingLinksService,
  ) {}

  @Get('tai-lieu/:employeeCode/:linkCode')
  async showForm(
    @Param('employeeCode') employeeCode: string,
    @Param('linkCode') linkCode: string,
    @Res() res: Response,
  ) {
    try {
      const link = await this.trackingLinksService.findByEmployeeAndLinkCode(employeeCode, linkCode);
      
      // Increment page view metric
      await this.trackingLinksService.incrementPageViews(link.id);

      // Serve public/index.html
      return res.sendFile(join(process.cwd(), 'public', 'index.html'));
    } catch (err) {
      return res.status(HttpStatus.NOT_FOUND).send(`
        <html>
          <head>
            <title>Lỗi - Không tìm thấy tài liệu</title>
            <meta charset="utf-8">
            <style>
              body { font-family: system-ui, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background-color: #f7f9fc; color: #333; }
              .card { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); text-align: center; max-width: 400px; }
              h1 { color: #e53e3e; font-size: 1.8rem; margin-top: 0; }
              p { color: #718096; line-height: 1.5; }
            </style>
          </head>
          <body>
            <div class="card">
              <h1>Không tìm thấy tài liệu</h1>
              <p>Đường dẫn không hợp lệ hoặc đã bị xóa. Vui lòng kiểm tra lại mã nhân viên và mã link.</p>
            </div>
          </body>
        </html>
      `);
    }
  }

  @Post('tai-lieu/:employeeCode/:linkCode/submit')
  async submitForm(
    @Param('employeeCode') employeeCode: string,
    @Param('linkCode') linkCode: string,
    @Body() body: { fullName: string; phone: string; studiedChinese: boolean },
  ) {
    const result = await this.formService.submit(employeeCode, linkCode, body);
    return {
      success: true,
      message: 'Thông tin của bạn đã được ghi nhận. Hệ thống sẽ chuyển hướng tải xuống tài liệu.',
      driveUrl: result.driveUrl,
    };
  }
}
