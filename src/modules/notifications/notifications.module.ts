import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Partner } from '../partners/domain/entities/partner.entity';
import { User } from '../users/domain/entities/user.entity';

import { EmailDispatchService } from '../../shared/services/email/email-dispatch.service';
import { EmailService } from '../../shared/services/email/email.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Partner, User]), // 🔥 CLAVE
  ],
  providers: [EmailDispatchService, EmailService],
  exports: [EmailDispatchService, EmailService],
})
export class NotificationsModule {}
