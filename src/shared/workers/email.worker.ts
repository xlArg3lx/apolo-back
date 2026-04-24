import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { Worker } from 'bullmq';
import { Redis } from 'ioredis';
import { EmailDispatchService } from '../services/email/email-dispatch.service';
import { EmailService } from '../services/email/email.service';

console.log('🔥 WORKER FILE CARGADO');

async function bootstrap() {
  console.log('🚀 BOOTSTRAP INICIANDO...');

  // 🔥 Inicializa Nest correctamente
  const app = await NestFactory.createApplicationContext(AppModule);

  console.log('✅ Nest cargado correctamente');

  const emailDispatchService = app.get(EmailDispatchService);
  const emailService = app.get(EmailService);

  // 🔥 Conexión Redis CORRECTA
  const connection = new Redis({
    host: '127.0.0.1',
    port: 6379,
    maxRetriesPerRequest: null, // 🔥 OBLIGATORIO en BullMQ
  });

  connection.on('connect', () => {
    console.log('🔌 Conectado a Redis');
  });

  connection.on('error', (err) => {
    console.error('❌ Error en Redis:', err);
  });

  console.log('🔧 Creando worker...');

  const worker = new Worker(
    'email-queue',
    async (job) => {
      console.log('🔥 JOB RECIBIDO:', job.name);
      console.log('📦 DATA:', job.data);

      try {
        const { processNumber, riskType, subRisk } = job.data;

        // 🎯 Obtener destinatarios
        const { directClients, intermediaries, analysts } =
          await emailDispatchService.getRecipients(riskType, subRisk);

        const emails = [
          ...directClients.map((p) => p.email),
          ...intermediaries.map((p) => p.email),
          ...analysts.map((u) => u.email),
        ];

        const uniqueEmails = [...new Set(emails)];

        console.log('📬 Emails a enviar:', uniqueEmails);

        if (!uniqueEmails.length) {
          console.warn('⚠️ No hay destinatarios, se omite envío');
          return;
        }

        // 📧 Enviar correo
        await emailService.send(
          uniqueEmails,
          'Nuevo proceso SECOP',
          `Se ha creado el proceso ${processNumber}`,
        );

        console.log('✅ Emails enviados:', uniqueEmails.length);
      } catch (error) {
        console.error('❌ Error procesando job:', error);
        throw error; // 🔥 necesario para que Bull marque failed
      }
    },
    {
      connection,
      concurrency: 5,
    },
  );

  // 🔥 Eventos del worker
  worker.on('ready', () => {
    console.log('✅ Worker listo y escuchando jobs...');
  });

  worker.on('completed', (job) => {
    console.log(`✅ Job completado: ${job.id}`);
  });

  worker.on('failed', (job, err) => {
    console.error(`❌ Job falló: ${job?.id}`, err);
  });

  worker.on('error', (err) => {
    console.error('❌ Error del worker:', err);
  });

  console.log('👂 Worker escuchando...');

  // 🔥 Mantener proceso vivo (clave en Windows)
  process.stdin.resume();
}

// 🔥 IMPORTANTE: manejar errores de bootstrap
bootstrap().catch((err) => {
  console.error('❌ ERROR CRÍTICO EN WORKER:', err);
});
