// teamsync/src/tasks/task.entity.ts
// import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, VersionColumn } from 'typeorm';

// @Entity()
// export class Task {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   title: string;

//   @Column({ nullable: true })
//   description: string;

//   @Column({ default: 'TODO' })
//   status: string;

//   @VersionColumn() // For optimistic locking
//   version: number;

//   @CreateDateColumn()
//   createdAt: Date;

//   @UpdateDateColumn()
//   updatedAt: Date;
// }
