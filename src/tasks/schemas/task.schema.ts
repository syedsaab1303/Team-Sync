// src/tasks/schemas/task.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })  // Automatically createdAt & updatedAt
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ default: 'TODO' })
  status: string;

  @Prop({ default: 1 })
  version: number;
  
  @Prop({ type: Types.ObjectId, ref: 'User', required: true }) // Reference User
  assignedUserId: Types.ObjectId;
  
}

export const TaskSchema = SchemaFactory.createForClass(Task);
