// teamsync/src/chat/dto/create-message.dto.ts
import { IsMongoId, IsString, IsNotEmpty } from 'class-validator';

export class CreateMessageDto {
  @IsMongoId()
  taskId: string;

  @IsMongoId()
  senderId: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
