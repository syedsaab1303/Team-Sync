// // teamsync/src/comments/comments.gateway.ts
// import {
//   WebSocketGateway,
//   WebSocketServer,
//   SubscribeMessage,
//   MessageBody,
// } from '@nestjs/websockets';
// import { Server } from 'socket.io';

// @WebSocketGateway({
//   cors: {
//     origin: '*',
//   },
// })
// export class CommentsGateway {
//   @WebSocketServer()
//   server: Server;

//   @SubscribeMessage('commentAdded')
//   commentAdded(@MessageBody() data: any) {
//     this.server.emit('commentAdded', data);
//   }

//   @SubscribeMessage('commentUpdated')
//   commentUpdated(@MessageBody() data: any) {
//     this.server.emit('commentUpdated', data);
//   }

//   @SubscribeMessage('commentDeleted')
//   commentDeleted(@MessageBody() data: any) {
//     this.server.emit('commentDeleted', data);
//   }
// }


import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class CommentsGateway {
  @WebSocketServer()
  server: Server;
}
