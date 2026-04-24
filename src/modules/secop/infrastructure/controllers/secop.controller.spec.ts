import { Test, TestingModule } from '@nestjs/testing';
import { SecopController } from './secop.controller';

describe('SecopController', () => {
  let controller: SecopController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SecopController],
    }).compile();

    controller = module.get<SecopController>(SecopController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
