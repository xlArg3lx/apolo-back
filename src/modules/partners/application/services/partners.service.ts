import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Partner } from '../../domain/entities/partner.entity';
import { CreatePartnerDto } from '../dto/create-partner.dto';

@Injectable()
export class PartnersService {
  constructor(
    @InjectRepository(Partner)
    private readonly partnerRepository: Repository<Partner>,
  ) {}

  async create(dto: CreatePartnerDto) {
    const existing = await this.partnerRepository.findOne({
      where: [{ code: dto.code }, { documentNumber: dto.documentNumber }],
    });

    if (existing) {
      throw new ConflictException(
        'Partner with same code or document already exists',
      );
    }

    const partner = this.partnerRepository.create(dto);
    return this.partnerRepository.save(partner);
  }
}
