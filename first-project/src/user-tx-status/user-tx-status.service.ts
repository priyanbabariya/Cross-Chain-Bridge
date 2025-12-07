import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class UserTxStatusService {

    constructor (private readonly databaseService: DatabaseService ) {}

    findAll() {
        return this.databaseService.userData.findMany();
    }

    addTx(data: any) {
        return this.databaseService.userData.create(
            {
                data,
            }
        )
    }

    updateTx(blockNumber: number) {
        return this.databaseService.userData.update(
            {
                data: {status: "completed" , isTried: true},
                where: {blockNumber}
            }
        )
    } 
    
    updateTry(blockNumber: number) {
        return this.databaseService.userData.update(
            {
                data: {isTried: true},
                where: {blockNumber}
            }
        )
    } 

}
