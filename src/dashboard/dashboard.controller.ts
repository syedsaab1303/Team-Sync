// teamsync/src/dashboard/dashboard.controller.ts
import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { TaskMetrics } from './interfaces/metrics.interface';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('metrics')
  async getMetrics(): Promise<TaskMetrics> {
    return await this.dashboardService.getTaskMetrics();
  }
}
