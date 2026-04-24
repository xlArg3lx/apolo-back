import { Test, TestingModule } from '@nestjs/testing';
import { SecopService } from './secop.service';

describe('SecopService', () => {
  let service: SecopService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecopService],
    }).compile();

    service = module.get<SecopService>(SecopService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
