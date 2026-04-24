import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'socialn27@gmail.com',
      pass: 'lzhh bjve vaoz bgbw', // ⚠️ no uses password normal
    },
  });

  async send(to: string[], subject: string, content: string) {
    try {
      console.log('📤 Enviando a:', to);

      const result = await this.transporter.sendMail({
        from: '"SECOP System" <socialn27@gmail.com>',
        to: to.join(','),
        subject,
        text: content,
      });

      console.log('✅ Email enviado:', result.messageId);
    } catch (error) {
      console.error('❌ Error enviando email:', error);
    }
  }
}
