// teamsync/src/comments/comments.controller.ts
import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  async getAllComments() {
    return this.commentsService.getAllComments();
  }

  @Get('task/:taskId')
  async getCommentsByTask(@Param('taskId') taskId: string) {
    return this.commentsService.getCommentsByTask(taskId);
  }

  @Post()
  async createComment(@Body() createDto: CreateCommentDto) {
    return this.commentsService.createComment(createDto);
  }

  @Put(':id')
  async updateComment(@Param('id') id: string, @Body() updateDto: UpdateCommentDto) {
    return this.commentsService.updateComment(id, updateDto);
  }

  @Delete(':id')
  async deleteComment(@Param('id') id: string) {
    return this.commentsService.deleteComment(id);
  }
}
