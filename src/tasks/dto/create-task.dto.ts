// teamsync/src/tasks/dto/create-task.dto.ts
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsMongoId } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(['TODO', 'IN_PROGRESS', 'DONE'])
  status?: string;

  @IsOptional()
  @IsString()
  @IsMongoId()
  assignedUserId?: number;
}

