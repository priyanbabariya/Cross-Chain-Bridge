import { Body, Controller, Get, Post } from '@nestjs/common';
import { NumberService } from './number.service';

@Controller('number')
export class NumberController {

    constructor(private readonly numberService: NumberService) {}

    @Post()
    updateNumber(@Body() data: any) {
        return this.numberService.updateNumber(data.letestBlockNumber);
    }

    @Post('create')
    createBlockNumber() {  
        return this.numberService.create();
    }
    
    @Get() 
    getBlockNumber() {
        return this.numberService.getBlockNumber();
    }

}
