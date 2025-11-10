// src/notifications/dto/create-notification.dto.ts

import { IsMongoId, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateNotificationDto {
  @IsMongoId()
  userId: string;

  @IsString()
  type: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsMongoId()
  taskId?: string;

  @IsOptional()
  @IsBoolean()
  read?: boolean;
}
