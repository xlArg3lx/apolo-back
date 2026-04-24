import { Module } from '@nestjs/common';
import { SecopController } from './infrastructure/controllers/secop.controller';
import { SecopService } from './application/services/secop.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SecopProcess } from './domain/entities/secop-process.entity';
import { Partner } from '../partners/domain/entities/partner.entity';
import { User } from '../users/domain/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SecopProcess, Partner, User]), // 🔥 CLAVE
  ],
  controllers: [SecopController],
  providers: [SecopService],
})
export class SecopModule {}
