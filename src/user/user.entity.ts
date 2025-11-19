import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryColumn()
  telegramId: number;

  @Column({ default: false })
  isPremium: boolean;

  @Column({ nullable: true })
  lastVoiceMessageAt?: Date;
}
