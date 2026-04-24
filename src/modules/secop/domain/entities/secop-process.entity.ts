import { Partner } from 'src/modules/partners/domain/entities/partner.entity';
import { User } from 'src/modules/users/domain/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';

export enum InterestLevel {
  HIGH = 'HIGH', // Con interes
  MEDIUM = 'MEDIUM', // Interes medio
  LOW = 'LOW', // Interes bajo
}

export enum ProcessStatus {
  REGISTERED = 'REGISTERED',
  IN_ANALYSIS = 'IN_ANALYSIS',
  AWARDED = 'AWARDED',
  NOT_AWARDED = 'NOT_AWARDED',
}

@Entity('secop_processes')
export class SecopProcess {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  processNumber: string;

  @Column()
  processType: string;

  @Column({ type: 'text' })
  contractObject: string;

  @Column({ type: 'decimal' })
  value: number;

  @Column({ type: 'timestamp' })
  publicationDate: Date;

  @Column({ type: 'timestamp' })
  closingDate: Date;

  @Column()
  entity: string;

  @Column()
  department: string;

  @Column()
  riskType: string;

  @Column()
  subRisk: string;

  @Column()
  term: string;

  @Column({ type: 'text', nullable: true })
  observations: string;

  @Column({
    type: 'enum',
    enum: InterestLevel,
    default: InterestLevel.LOW,
  })
  interestLevel: InterestLevel;

  @Column({
    type: 'enum',
    enum: ProcessStatus,
    default: ProcessStatus.REGISTERED,
  })
  status: ProcessStatus;

  @ManyToMany(() => Partner, { nullable: true })
  @JoinTable({
    name: 'secop_process_partners',
  })
  partners: Partner[];

  @ManyToMany(() => User, { nullable: true })
  @JoinTable({
    name: 'secop_process_users',
  })
  analysts: User[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
