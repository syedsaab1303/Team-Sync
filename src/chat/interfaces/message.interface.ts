// teamsync/src/chat/interfaces/message.interface.ts
export interface Message {
  id: number;
  taskId: number;
  sender: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
