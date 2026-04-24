import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import {
  PartnerType,
  PartnerStatus,
} from '../../domain/entities/partner.entity';

export class CreatePartnerDto {
  @IsString()
  @IsNotEmpty()
  branch: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  documentNumber: string;

  @IsEnum(PartnerStatus)
  status: PartnerStatus;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  mobile?: string;

  @IsString()
  riskType: string;

  @IsString()
  subRisk: string;

  @IsString()
  assignedAnalyst: string;

  @IsEnum(PartnerType)
  partnerType: PartnerType;
}
