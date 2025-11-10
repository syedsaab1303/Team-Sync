// // teamsync/src/chat/chat.service.ts
// import { Injectable, NotFoundException } from '@nestjs/common';
// import { Message } from './interfaces/message.interface';
// import { CreateMessageDto } from './dto/create-message.dto';
// import { ChatGateway } from './chat.gateway';

// @Injectable()
// export class ChatService {
//   private messages: Message[] = [];
//   private nextId = 1;

//   constructor(private readonly gateway: ChatGateway) {}

//   getMessagesByTask(taskId: number): Message[] {
//     return this.messages.filter(msg => msg.taskId === taskId);
//   }

//   createMessage(createDto: CreateMessageDto): Message {
//     const newMessage: Message = {
//       id: this.nextId++,
//       taskId: createDto.taskId,
//       sender: createDto.sender,
//       content: createDto.content,
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     };
//     this.messages.push(newMessage);

//     // Real-time message broadcast karo clients ko
//     this.gateway.server.emit('messageCreated', newMessage);

//     return newMessage;
//   }
// }



import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Message, MessageDocument } from './schemas/message.schema';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class ChatService {
  constructor(@InjectModel(Message.name) private messageModel: Model<MessageDocument>) {}

    // Get messages for a task, populate sender info
    async getMessagesByTask(taskId: string): Promise<Message[]> {
      return this.messageModel.find({ taskId }).populate('senderId').exec();
    }

  async createMessage(createDto: CreateMessageDto): Promise<Message> {
    const newMessage = new this.messageModel(createDto);
    return newMessage.save();
  }

  async deleteMessage(id: string): Promise<{ message: string }> {
    const result = await this.messageModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) throw new NotFoundException('Message not found');
    return { message: 'Message deleted successfully' };
  }

  async getAllMessages(): Promise<Message[]> {
    return this.messageModel.find().exec();
  }

}
