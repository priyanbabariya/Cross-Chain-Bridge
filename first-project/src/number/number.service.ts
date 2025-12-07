import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class NumberService {

    constructor(private readonly dtabaseService: DatabaseService) {}

    create() {
        return this.dtabaseService.blockNumber.create({
            data: {
                letestBlockNumber: 0,
            },
        });
    }

    updateNumber(blockNumbe2: number) {
        return this.dtabaseService.blockNumber.update({
            where: {
                id: 1,
            },
            data: {
                letestBlockNumber: blockNumbe2,
            },  
        })
    }
    
    getBlockNumber() {
        return this.dtabaseService.blockNumber.findFirst({
            where: {
                id: 1,
            },
        });
    }
        

}
