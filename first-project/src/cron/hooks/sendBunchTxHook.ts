import { ethers } from 'ethers';
import { mintAbi } from './mintAbi'
import axios from 'axios';
export async function sendTx(events) {

  type TransferArg = {
    to: string;
    amount: bigint;
  };

  let arg: TransferArg[] = [];

  const rpc = process.env.BASE_RPC_URL;
  const mintAddress = process.env.MINT_ADDRESS;
  const privateKey = process.env.PRIVATE_KEY;

  const baseRpc = new ethers.JsonRpcProvider(rpc);
 
  if (!privateKey)
    return

  const wallate = new ethers.Wallet(privateKey, baseRpc);

  if (!mintAddress || !wallate)
    return

  const mintContract = new ethers.Contract(mintAddress, mintAbi, wallate);

  for (let i = 0; i < events.length; i++) {
    arg[i] = {
      to: events[i].args[0],
      amount: ethers.parseEther(
        (parseFloat(ethers.formatUnits(events[i].args[1], 18)) / 10).toString()
      ),
    };

    if (i == events.length - 1) {
      try {
        const txResponse = await mintContract.bunchMint(arg);
        const txRecipt = await txResponse.wait();
        if (txRecipt.status === 1) {
          for (let i = 0; i < events.length; i++) {
            axios.patch("http://localhost:3000/user-tx-status", {
              blockNumber: events[i].blockNumber
            })
          }

          console.log(events.length * 100, "Tokens minted successfully in bunch.");
        } else {
          console.log("Transaction failed for bunch minting tokens.");
          for (let i = 0; i < events.length; i++) {
            axios.patch("http://localhost:3000/user-tx-status/try", {
              blockNumber: events[i].blockNumber
            })
          }
        }
      } catch (err) {
        console.log("Error during bunching tokens: ", err);
        for (let i = 0; i < events.length; i++) {
          axios.patch("http://localhost:3000/user-tx-status/try", {
            blockNumber: events[i].blockNumber
          })
        }
      }
    }
  }

}