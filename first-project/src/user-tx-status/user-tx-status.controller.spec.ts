import { Test, TestingModule } from '@nestjs/testing';
import { UserTxStatusController } from './user-tx-status.controller';

describe('UserTxStatusController', () => {
  let controller: UserTxStatusController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserTxStatusController],
    }).compile();

    controller = module.get<UserTxStatusController>(UserTxStatusController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
