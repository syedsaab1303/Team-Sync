import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PresenceService } from './presence.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class PresenceGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly presenceService: PresenceService) {}

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.presenceService.setUserOnline(client.id, userId);
      this.broadcastOnlineUsers();
      console.log(`User connected: ${userId} (socket: ${client.id})`);
    }
  }

  handleDisconnect(client: Socket) {
    this.presenceService.setUserOffline(client.id);
    this.broadcastOnlineUsers();
    console.log(`Socket disconnected: ${client.id}`);
  }

  @SubscribeMessage('userViewingTask')
  handleUserViewingTask(
    @MessageBody() data: { userId: string; taskId: number },
    @ConnectedSocket() client: Socket,
  ) {
    this.presenceService.setUserCurrentTask(data.userId, data.taskId);
    this.broadcastOnlineUsers();
    this.broadcastUsersByTask(data.taskId);
    console.log(`User ${data.userId} is viewing task ${data.taskId}`);
  }

  broadcastOnlineUsers() {
    const users = this.presenceService.getOnlineUsers();
    this.server.emit('onlineUsers', users);
  }

  broadcastUsersByTask(taskId: number) {
    const users = this.presenceService.getUsersByTask(taskId);
    this.server.emit(`usersViewingTask_${taskId}`, users);
  }
}
