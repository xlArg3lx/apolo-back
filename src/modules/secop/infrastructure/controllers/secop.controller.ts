import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { SecopService } from '../../application/services/secop.service';
import { CreateSecopProcessDto } from '../../application/dto/create-secop-process.dto';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { AssignPartnersDto } from '../../application/dto/assign-partners.dto';
import { AssignAnalystsDto } from '../../application/dto/assign-analysts.dto';

@Controller('secop')
export class SecopController {
  constructor(private readonly secopService: SecopService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateSecopProcessDto) {
    return this.secopService.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.secopService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/partners')
  assignPartners(@Param('id') id: string, @Body() dto: AssignPartnersDto) {
    return this.secopService.assignPartners(id, dto.partnerIds);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/analysts')
  assignAnalysts(@Param('id') id: string, @Body() dto: AssignAnalystsDto) {
    return this.secopService.assignAnalysts(id, dto.analystIds);
  }

  @Post(':id/partners')
  addPartners(@Param('id') id: string, @Body() dto: AssignPartnersDto) {
    return this.secopService.addPartners(id, dto.partnerIds);
  }

  @Delete(':id/partners/:partnerId')
  removePartner(
    @Param('id') id: string,
    @Param('partnerId') partnerId: string,
  ) {
    return this.secopService.removePartner(id, partnerId);
  }
}
