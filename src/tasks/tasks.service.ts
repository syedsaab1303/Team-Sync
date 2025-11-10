// teamsync/src/tasks/tasks.service.ts
import { Injectable, NotFoundException, ConflictException, Inject, forwardRef } from '@nestjs/common';
import { TasksGateway } from './tasks.gateway';
// import { Task } from './interfaces/task.interface';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { NotificationsService } from '../notifications/notifications.service';
import { DashboardGateway } from '../dashboard/dashboard.gateway';
import { DashboardService } from '../dashboard/dashboard.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';


@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    private readonly gateway: TasksGateway,
    private readonly notificationsService: NotificationsService,
    private readonly dashboardGateway: DashboardGateway,
    @Inject(forwardRef(() => DashboardService))
    private readonly dashboardService: DashboardService,
  ) {}

  // async getAllTasks(): Promise<Task[]> {
  //   return this.taskModel.find().exec();
  // }

  // async getTaskById(id: string): Promise<Task> {
  //   const task = await this.taskModel.findById(id).exec();
  //   if (!task) throw new NotFoundException(`Task with ID ${id} not found`);
  //   return task;
  // }


async getTaskById(id: string): Promise<Task> {
  const task = await this.taskModel.findById(id).populate('assignedUserId').exec();
  if (!task) {
    throw new NotFoundException(`Task with ID ${id} not found`);
  }
  return task;
}

  // Or get all tasks with full user info
  async getAllTasks(): Promise<Task[]> {
    return this.taskModel.find().populate('assignedUserId').exec();
  }


  async createTask(createTaskDto: CreateTaskDto): Promise<Task> {
    const newTask = new this.taskModel({ ...createTaskDto, version: 1 });
    const createdTask = await newTask.save();
    this.gateway.server.emit('taskCreated', createdTask);
    
  // **Dashboard metrics update & broadcast**
  const metrics = await this.dashboardService.getTaskMetrics();
  this.dashboardGateway.broadcastMetrics(metrics);
    // this.broadcastDashboardMetrics();

    if (createTaskDto.assignedUserId) {
      this.notificationsService.createNotification({
        userId: String(createTaskDto.assignedUserId),
        type: 'taskAssigned',
        message: `A new task "${createdTask.title}" assigned to you.`,
      });
    }
    return createdTask;
  }

  async updateTask(id: string, updateTaskDto: UpdateTaskDto, clientVersion: number): Promise<Task> {
    const taskDoc = await this.taskModel.findById(id).exec();
    if (!taskDoc) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    if (taskDoc.version !== clientVersion) {
      throw new ConflictException('Conflict detected: Task has been modified by another user');
    }

    Object.assign(taskDoc, updateTaskDto);
    taskDoc.version++;
    await taskDoc.save();

    this.gateway.server.emit('taskUpdated', taskDoc);
    // this.broadcastDashboardMetrics();
    
  // **Dashboard metrics update & broadcast**
  const metrics = await this.dashboardService.getTaskMetrics();
  this.dashboardGateway.broadcastMetrics(metrics);
    return taskDoc;
  }


  async deleteTask(id: string): Promise<{ message: string }> {
  const result = await this.taskModel.deleteOne({ _id: id }).exec();
  if (result.deletedCount === 0) {
    throw new NotFoundException(`Task with ID ${id} not found`);
  }
  this.gateway.server.emit('taskDeleted', id);
  // **Dashboard metrics update & broadcast**
  const metrics = await this.dashboardService.getTaskMetrics();
  this.dashboardGateway.broadcastMetrics(metrics);

  // Return response object
  return { message: 'Task deleted successfully' };
}


  private async broadcastDashboardMetrics() {
    const metrics = await this.dashboardService.getTaskMetrics();
    this.dashboardGateway.broadcastMetrics(metrics);
  }
}
