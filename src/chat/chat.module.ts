// teamsync/src/chat/chat.module.ts
// import { Module } from '@nestjs/common';
// import { ChatController } from './chat.controller';
// import { ChatService } from './chat.service';
// import { ChatGateway } from './chat.gateway';

// @Module({
//   controllers: [ChatController],
//   providers: [ChatService, ChatGateway],
// })
// export class ChatModule {}


import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Message, MessageSchema } from './schemas/message.schema';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [MongooseModule.forFeature([{ name: Message.name, schema: MessageSchema }])],
  controllers: [ChatController],
  providers: [ChatService, ChatGateway],
  exports: [ChatService],
})
export class ChatModule {}
