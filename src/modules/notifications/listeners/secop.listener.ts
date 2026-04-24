import { OnEvent } from '@nestjs/event-emitter';
import { Injectable } from '@nestjs/common';
import { emailQueue } from '../../../shared/queues/email.queue';

@Injectable()
export class SecopListener {
  @OnEvent('secop.created')
  async handleSecopCreated(payload: any) {
    await emailQueue.add('send-email', payload);
  }
}
