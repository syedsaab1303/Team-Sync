// teamsync/src/chat/chat.controller.ts
import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('task/:taskId')
  async getMessagesByTask(@Param('taskId') taskId: string) {
    return this.chatService.getMessagesByTask(taskId);
  }

  @Get()  // Get all chat messages
  async getAllMessages() {
    return this.chatService.getAllMessages();
  }

  @Post()
  async createMessage(@Body() createDto: CreateMessageDto) {
    return this.chatService.createMessage(createDto);
  }

  @Delete(':id')
  async deleteMessage(@Param('id') id: string) {
    return this.chatService.deleteMessage(id);
  }
}

