import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { DatabaseModule } from './database/database.module';
import { EmployeesModule } from './employees/employees.module';
import { NumberModule } from './number/number.module';
import { UserTxStatusModule } from './user-tx-status/user-tx-status.module';
import { CronModule } from './cron/cron.module';

@Module({
  imports: [UserModule, DatabaseModule, EmployeesModule, NumberModule, UserTxStatusModule, CronModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
