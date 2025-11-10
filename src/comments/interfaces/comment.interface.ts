// teamsync/src/comments/interfaces/comment.interface.ts
export interface Comment {
  id: number;
  taskId: number;
  author: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
