// teamsync/src/tasks/interfaces/task.interface.ts
export interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}
