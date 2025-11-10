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

@WebSocketGateway({
  cors: {
    origin: '*', // Development ke liye, production me specific origin rakhna
  },
})
export class TasksGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  // Memory me online users track karne ke liye
  private onlineUsers: Map<string, string> = new Map();

  handleConnection(client: Socket) {
    // Query mein userId aya to save kar lo
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.onlineUsers.set(client.id, userId);
      this.broadcastOnlineUsers();
    }
    console.log('User connected:', client.id, userId);
  }

  handleDisconnect(client: Socket) {
    this.onlineUsers.delete(client.id);
    this.broadcastOnlineUsers();
    console.log('User disconnected:', client.id);
  }

  // Sabko online user list bhejo
  broadcastOnlineUsers() {
    const users = Array.from(this.onlineUsers.values());
    this.server.emit('onlineUsers', users);
  }

  // Manual event: front-end ne kuch bola to use handle karo
  @SubscribeMessage('taskUpdated')
  handleTaskUpdated(@MessageBody() data: any) {
    // Sabko batado koi task update hua
    this.server.emit('taskUpdated', data);
  }

  @SubscribeMessage('taskCreated')
  handleTaskCreated(@MessageBody() data: any) {
    this.server.emit('taskCreated', data);
  }

  @SubscribeMessage('taskDeleted')
  handleTaskDeleted(@MessageBody() data: any) {
    this.server.emit('taskDeleted', data);
  }
}
