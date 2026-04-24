import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
  IsOptional,
} from 'class-validator';
import {
  InterestLevel,
  ProcessStatus,
} from '../../domain/entities/secop-process.entity';

export class CreateSecopProcessDto {
  @IsString()
  @IsNotEmpty()
  processNumber: string;

  @IsString()
  @IsNotEmpty()
  processType: string;

  @IsString()
  @IsNotEmpty()
  contractObject: string;

  @IsNumber()
  value: number;

  @IsDateString()
  publicationDate: string;

  @IsDateString()
  closingDate: string;

  @IsString()
  entity: string;

  @IsString()
  department: string;

  @IsString()
  riskType: string;

  @IsString()
  subRisk: string;

  @IsString()
  term: string;

  @IsOptional()
  @IsString()
  observations?: string;

  @IsEnum(InterestLevel)
  interestLevel: InterestLevel;

  @IsOptional()
  @IsEnum(ProcessStatus)
  status?: ProcessStatus;

  @IsOptional()
  partnerIds?: string[];

  @IsOptional()
  analystIds?: string[];
}
