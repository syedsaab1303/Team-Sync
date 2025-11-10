// src/notifications/notifications.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument } from './schemas/notification.schema';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(@InjectModel(Notification.name) private notifModel: Model<NotificationDocument>) {}

  async createNotification(createDto: CreateNotificationDto): Promise<Notification> {
    const newNotif = new this.notifModel(createDto);
    return newNotif.save();
  }

  async getAllNotifications(): Promise<Notification[]> {
    return this.notifModel.find().exec();
  }

    // Get notifications for a user, with optional task info
    async getUserNotifications(userId: string): Promise<Notification[]> {
        return this.notifModel.find({ userId }).populate('taskId').exec();
    }

  async markAsRead(id: string): Promise<{ message: string }> {
    const notif = await this.notifModel.findById(id).exec();
    if (!notif) throw new NotFoundException('Notification not found');
    notif.read = true;
    await notif.save();
    return { message: 'Notification updated' };
  }

  async deleteNotification(id: string): Promise<void> {
    const result = await this.notifModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) throw new NotFoundException('Notification not found');
  }

}
