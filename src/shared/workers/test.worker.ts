import { Worker } from 'bullmq';
import { Redis } from 'ioredis';

console.log('🔥 TEST WORKER START');

const connection = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null, // 🔥 CLAVE
});

new Worker(
  'email-queue',
  async (job) => {
    console.log('🔥 JOB DETECTADO:', job.data);
  },
  { connection },
);

console.log('👂 ESCUCHANDO...');

// mantener vivo
process.stdin.resume();
