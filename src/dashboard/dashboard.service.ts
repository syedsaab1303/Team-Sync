// teamsync/src/dashboard/dashboard.service.ts
import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { TaskMetrics } from './interfaces/metrics.interface';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class DashboardService {
  constructor(
    @Inject(forwardRef(() => TasksService))
    private readonly tasksService: TasksService,
  ) {}

  async getTaskMetrics(): Promise<TaskMetrics> {
    const tasks = await this.tasksService.getAllTasks();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'DONE').length;
    const pendingTasks = tasks.filter(t => t.status === 'TODO').length;
    const inProgressTasks = tasks.filter(t => t.status === 'IN_PROGRESS').length;

    return {
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
    };
  }
}
