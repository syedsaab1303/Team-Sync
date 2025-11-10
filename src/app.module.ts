// teamsync/src/app.module.ts
import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { CommentsModule } from './comments/comments.module';
import { NotificationsModule } from './notifications/notifications.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ChatModule } from './chat/chat.module';
import { PresenceModule } from './presence/presence.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://syedtamzeed1303_db_user:yCwSVEvlD0UKr2e1@cluster1.apmv5yy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1'),
    TasksModule,
    CommentsModule,
    NotificationsModule,
    DashboardModule,
    ChatModule,
    PresenceModule,
    UsersModule,
  ],
})
export class AppModule {}
