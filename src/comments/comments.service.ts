// teamsync/src/comments/comments.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(@InjectModel(Comment.name) private commentModel: Model<CommentDocument>) {}

    // Get comments on a task with user details
    async getCommentsByTask(taskId: string): Promise<Comment[]> {
        return this.commentModel.find({ taskId }).populate('authorId').exec();
    }

  async createComment(createDto: CreateCommentDto): Promise<Comment> {
    const newComment = new this.commentModel(createDto);
    return newComment.save();
  }

  async updateComment(id: string, updateDto: UpdateCommentDto): Promise<Comment> {
    const comment = await this.commentModel.findById(id).exec();
    if (!comment) throw new NotFoundException('Comment not found');
    if (updateDto.content) comment.content = updateDto.content;
    return comment.save();
  }

  async deleteComment(id: string): Promise<{ message: string }> {
    const result = await this.commentModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('Comment not found');
    }
    return { message: 'Comment deleted successfully' };
  }

  async getAllComments(): Promise<Comment[]> {
    return this.commentModel.find().exec();
  }
}


