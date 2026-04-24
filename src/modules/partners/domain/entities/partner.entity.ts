import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum PartnerType {
  DIRECT_CLIENT = 'DIRECT_CLIENT',
  INTERMEDIARY = 'INTERMEDIARY',
}

export enum PartnerStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

@Entity('partners')
export class Partner {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  branch: string; // Sucursal

  @Column({ unique: true })
  code: string; // Clave

  @Column()
  name: string;

  @Column({ unique: true })
  documentNumber: string;

  @Column({
    type: 'enum',
    enum: PartnerStatus,
    default: PartnerStatus.ACTIVE,
  })
  status: PartnerStatus;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  mobile: string;

  @Column()
  riskType: string;

  @Column()
  subRisk: string;

  @Column()
  assignedAnalyst: string;

  @Column({
    type: 'enum',
    enum: PartnerType,
  })
  partnerType: PartnerType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
