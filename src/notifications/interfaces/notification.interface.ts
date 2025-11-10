export interface Notification {
  id: number;
  userId: string;           // Jise notification milegi
  type: string;             // Example: 'taskAssigned', 'deadlineUpdated', 'commentAdded'
  message: string;
  createdAt: Date;
  read: boolean;            // Notification read hua ya nahi
}
