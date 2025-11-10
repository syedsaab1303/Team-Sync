// teamsync/src/dashboard/dashboard.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' }
})
export class DashboardGateway {
  @WebSocketServer()
  server: Server;

  // Broadcast metrics to all clients
  broadcastMetrics(metrics: any) {
    this.server.emit('dashboardMetrics', metrics);
  }
}
