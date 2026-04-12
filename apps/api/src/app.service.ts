import { Injectable } from '@nestjs/common';
import { HealthResponse } from './types/health-response';

@Injectable()
export class AppService {
  getHealth(): HealthResponse {
    return {
      status: 'ok',
      service: '@c14/api',
    };
  }
}
