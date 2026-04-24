import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import { SecopProcess } from '../../domain/entities/secop-process.entity';
import { CreateSecopProcessDto } from '../dto/create-secop-process.dto';
import { Partner } from '../../../partners/domain/entities/partner.entity';
import { User } from '../../../users/domain/entities/user.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class SecopService {
  constructor(
    @InjectRepository(SecopProcess)
    private readonly secopRepository: Repository<SecopProcess>,

    @InjectRepository(Partner)
    private readonly partnerRepository: Repository<Partner>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreateSecopProcessDto) {
    const { partnerIds, analystIds, ...rest } = dto;

    const partners = partnerIds?.length
      ? await this.partnerRepository.findBy({ id: In(partnerIds) })
      : [];

    const analysts = analystIds?.length
      ? await this.userRepository.findBy({ id: In(analystIds) })
      : [];

    if (partnerIds?.length && partners.length !== partnerIds.length) {
      throw new NotFoundException('Some partners not found');
    }

    if (analystIds?.length && analysts.length !== analystIds.length) {
      throw new NotFoundException('Some analysts not found');
    }

    const process = this.secopRepository.create({
      ...rest,
      partners,
      analysts,
      publicationDate: new Date(rest.publicationDate),
      closingDate: new Date(rest.closingDate),
    });

    const saved = await this.secopRepository.save(process);

    this.eventEmitter
      .emitAsync('secop.created', {
        processId: saved.id,
        processNumber: saved.processNumber,
        riskType: saved.riskType,
        subRisk: saved.subRisk,
      })
      .catch((err) => {
        console.error('❌ Event error:', err);
      });

    return saved;
  }

  async findAll() {
    return this.secopRepository.find({
      relations: ['partners', 'analysts'], // 🔥 importante
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async assignPartners(processId: string, partnerIds: string[]) {
    const process = await this.secopRepository.findOne({
      where: { id: processId },
      relations: ['partners'],
    });

    if (!process) {
      throw new NotFoundException('Process not found');
    }

    const partners = await this.partnerRepository.findBy({
      id: In(partnerIds),
    });

    process.partners = partners;

    return this.secopRepository.save(process);
  }

  async assignAnalysts(processId: string, analystIds: string[]) {
    const process = await this.secopRepository.findOne({
      where: { id: processId },
      relations: ['analysts'],
    });

    if (!process) {
      throw new NotFoundException('Process not found');
    }

    const analysts = await this.userRepository.findBy({
      id: In(analystIds),
    });

    process.analysts = analysts;

    return this.secopRepository.save(process);
  }

  async addPartners(processId: string, partnerIds: string[]) {
    const process = await this.secopRepository.findOne({
      where: { id: processId },
      relations: ['partners'],
    });

    if (!process) {
      throw new NotFoundException('Process not found');
    }

    const partners = await this.partnerRepository.findBy({
      id: In(partnerIds),
    });

    // evitar duplicados
    const existingIds = new Set(process.partners.map((p) => p.id));

    const newPartners = partners.filter((p) => !existingIds.has(p.id));

    process.partners = [...process.partners, ...newPartners];

    return this.secopRepository.save(process);
  }

  async removePartner(processId: string, partnerId: string) {
    const process = await this.secopRepository.findOne({
      where: { id: processId },
      relations: ['partners'],
    });

    if (!process) {
      throw new NotFoundException('Process not found');
    }

    process.partners = process.partners.filter((p) => p.id !== partnerId);

    return this.secopRepository.save(process);
  }

  async addAnalysts(processId: string, analystIds: string[]) {
    const process = await this.secopRepository.findOne({
      where: { id: processId },
      relations: ['analysts'],
    });

    if (!process) {
      throw new NotFoundException('Process not found');
    }

    const analysts = await this.userRepository.findBy({
      id: In(analystIds),
    });

    const existingIds = new Set(process.analysts.map((a) => a.id));

    const newAnalysts = analysts.filter((a) => !existingIds.has(a.id));

    process.analysts = [...process.analysts, ...newAnalysts];

    return this.secopRepository.save(process);
  }
}
