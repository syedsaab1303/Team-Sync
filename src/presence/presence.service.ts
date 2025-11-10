import { Injectable } from '@nestjs/common';

@Injectable()
export class PresenceService {
  private onlineUsers: Map<string, string> = new Map(); // socketId -> userId
  private userCurrentTask: Map<string, number> = new Map(); // userId -> taskId

  setUserOnline(socketId: string, userId: string) {
    this.onlineUsers.set(socketId, userId);
  }

  setUserOffline(socketId: string) {
    const userId = this.onlineUsers.get(socketId);
    if (userId) {
      this.userCurrentTask.delete(userId);
    }
    this.onlineUsers.delete(socketId);
  }

  setUserCurrentTask(userId: string, taskId: number) {
    this.userCurrentTask.set(userId, taskId);
  }

  getOnlineUsers() {
    return Array.from(new Set(this.onlineUsers.values()));
  }

  getUsersByTask(taskId: number): string[] {
    const users: string[] = [];
    for (const [userId, tId] of this.userCurrentTask.entries()) {
      if (tId === taskId) users.push(userId);
    }
    return users;
  }
}
