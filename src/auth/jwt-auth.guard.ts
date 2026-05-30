import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    if (err || !user) {
      const response = context.switchToHttp().getResponse();
      const request = context.switchToHttp().getRequest();
      
      // If it is an API request, throw unauthorized JSON error
      if (request.url.startsWith('/api/')) {
        throw err || new UnauthorizedException('Chưa đăng nhập');
      }
      
      // Otherwise, redirect to login page
      return response.redirect('/login');
    }
    return user;
  }
}
