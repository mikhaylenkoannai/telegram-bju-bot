import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import TelegramBot from 'node-telegram-bot-api';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: TelegramBot | null;

  constructor(private configService: ConfigService) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) {
      throw new Error('TELEGRAM_BOT_TOKEN не задан в .env');
    }
    this.bot = token ? new TelegramBot(token, { polling: true }) : null;
    console.log('Создан бот:', this.bot);

    this.bot?.on('polling_error', (err) => {
      console.error('Polling error:', err);
    });
  }

  onModuleInit() {
    this.bot?.on('message', async (msg) => {
      console.log('Получено сообщение:', msg);
      if (msg.voice) {
        console.log('Получено голосовое:', msg.voice.file_id);
        // Позже: вызов сервиса обработки
      }
    });
  }

  getBotInstance(): TelegramBot | null {
    return this.bot;
  }
}
