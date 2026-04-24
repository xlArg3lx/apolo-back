import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Partner,
  PartnerType,
} from 'src/modules/partners/domain/entities/partner.entity';
import { User } from 'src/modules/users/domain/entities/user.entity';

@Injectable()
export class EmailDispatchService {
  constructor(
    @InjectRepository(Partner)
    private readonly partnerRepository: Repository<Partner>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getRecipients(riskType: string, subRisk: string) {
    // 🔹 Clientes directos filtrados
    const directClients = await this.partnerRepository.find({
      where: {
        partnerType: PartnerType.DIRECT_CLIENT,
        riskType,
        subRisk,
      },
    });

    // 🔹 Intermediarios (todos)
    const intermediaries = await this.partnerRepository.find({
      where: {
        partnerType: PartnerType.INTERMEDIARY,
      },
    });

    // 🔹 Analistas (todos)
    const analysts = await this.userRepository.find();

    return {
      directClients,
      intermediaries,
      analysts,
    };
  }
}
