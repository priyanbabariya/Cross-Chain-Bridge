import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { UserTxStatusService } from './user-tx-status.service';

@Controller('user-tx-status')
export class UserTxStatusController {
    constructor (private readonly userTxStatusService: UserTxStatusService ) {}

    @Get()
    findAll() {
        return this.userTxStatusService.findAll();
    }

    @Post() 
    addTx(@Body() data: any){
        return this.userTxStatusService.addTx(data);
    }

    @Patch()
    updateTx(@Body() data: any) {
        return this.userTxStatusService.updateTx(data.blockNumber)
    }

    @Patch("try")
    updateTry(@Body() data: any) {
        return this.userTxStatusService.updateTry(data.blockNumber)
    }
}
