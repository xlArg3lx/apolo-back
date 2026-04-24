import { IsArray, IsUUID } from 'class-validator';

export class AssignPartnersDto {
  @IsArray()
  @IsUUID('all', { each: true })
  partnerIds: string[];
}
