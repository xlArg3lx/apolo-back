import { IsArray, IsUUID } from 'class-validator';

export class AssignAnalystsDto {
  @IsArray()
  @IsUUID('all', { each: true })
  analystIds: string[];
}
