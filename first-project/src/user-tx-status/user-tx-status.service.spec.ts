import { Test, TestingModule } from '@nestjs/testing';
import { UserTxStatusService } from './user-tx-status.service';

describe('UserTxStatusService', () => {
  let service: UserTxStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserTxStatusService],
    }).compile();

    service = module.get<UserTxStatusService>(UserTxStatusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
