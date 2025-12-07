import { Module } from '@nestjs/common';
import { UserTxStatusService } from './user-tx-status.service';
import { UserTxStatusController } from './user-tx-status.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [UserTxStatusService],
  controllers: [UserTxStatusController]
})
export class UserTxStatusModule {}
