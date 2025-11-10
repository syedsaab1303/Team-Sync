// teamsync/src/comments/dto/create-comment.dto.ts
import { IsString, IsMongoId, IsNotEmpty } from 'class-validator';

export class CreateCommentDto {
  @IsMongoId({ message: 'taskId must be a valid MongoDB ObjectId string' })
  taskId: string;

  @IsMongoId() 
  authorId: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
