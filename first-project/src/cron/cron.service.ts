import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import axios from 'axios';
import { ethers } from 'ethers';
import { lockAbi } from './lock';
import { sendTx } from "./hooks/sendBunchTxHook";


@Injectable()
export class CronService {
    @Cron(CronExpression.EVERY_5_SECONDS)
    async handeBunch() {


        const response = await axios.get("http://localhost:3000/number");
        const startBlock = await response.data.letestBlockNumber;

        const lockAddress = process.env.Lock_ADDRESS;
        const sepoliaRpc = process.env.SEPOLIA_RPC_URL
        const rpcProvider = new ethers.JsonRpcProvider(sepoliaRpc);
        
        if (!lockAddress || !rpcProvider) {
            return;
        }

        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, rpcProvider);
        const lockContrect = new ethers.Contract(lockAddress, lockAbi, wallet);


        const filter = await lockContrect.filters.LockEvent();
        const latestBlock = await rpcProvider.getBlockNumber();
        const events = await lockContrect.queryFilter(
            filter,
            startBlock,
            latestBlock
        )

        console.log(events.length , "pendding tx founded");

        await sendTx(events);

        console.log(latestBlock);

        axios.post("http://localhost:3000/number", {
            letestBlockNumber: latestBlock,
        });
    }
}
