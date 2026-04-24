import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PartnersService } from '../../application/services/partners.service';
import { CreatePartnerDto } from '../../application/dto/create-partner.dto';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';

@Controller('partners')
export class PartnersController {
  constructor(private readonly partnersService: PartnersService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreatePartnerDto) {
    return this.partnersService.create(dto);
  }
}
