import { Queue } from 'bullmq';
import { redisConnection } from '../database/redis.config';

export const emailQueue = new Queue('email-queue', {
  connection: redisConnection,
});
