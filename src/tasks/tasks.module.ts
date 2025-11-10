import { Module, forwardRef } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TasksGateway } from './tasks.gateway'; // <-- Add this
import { NotificationsModule } from '../notifications/notifications.module';  // <-- Import
import { DashboardModule } from '../dashboard/dashboard.module'; // <-- Add this
import { MongooseModule } from '@nestjs/mongoose';
import { Task, TaskSchema } from './schemas/task.schema';

@Module({
   imports: [
    NotificationsModule,
    forwardRef(() => DashboardModule), // <-- use forwardRef here too
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
  ],
  controllers: [TasksController],
  providers: [TasksService, TasksGateway],    // <-- Aur yahan bhi add karo
  exports: [TasksService], // Optional, if use karna hai baaki modules me
})
export class TasksModule {}
