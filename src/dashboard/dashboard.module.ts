// teamsync/src/dashboard/dashboard.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { TasksModule } from '../tasks/tasks.module';
import { DashboardGateway } from './dashboard.gateway';

@Module({
  imports: [
    forwardRef(() => TasksModule), // Circular dependency resolve karne ke liye
  ],
  controllers: [DashboardController],
  providers: [DashboardService, DashboardGateway],
  exports: [DashboardService, DashboardGateway],
})
export class DashboardModule {}
