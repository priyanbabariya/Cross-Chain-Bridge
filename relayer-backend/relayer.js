const { ethers, AbiCoder, lock } = require("ethers");
const { lockAbi } = require("./lockAbi");
const { mintAbi } = require("./mint");
const { tokenAbi } = require("./token");
const axios = require("axios");

require("dotenv").config();

const sepoliaRpc = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
const baseRpc = new ethers.JsonRpcProvider(process.env.BASE_RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, baseRpc);
const wallet2 = new ethers.Wallet(process.env.PRIVATE_KEY, sepoliaRpc);

const lockAbi2 = lockAbi;
const mintAbi2 = mintAbi;
const tokenAbi2 = tokenAbi;

const lockContract = new ethers.Contract(
  process.env.LOCK_ADDRESS,
  lockAbi2,
  wallet2
);
const mintContract = new ethers.Contract(
  process.env.MINT_ADDRESS,
  mintAbi2,
  wallet
);
const tokenContract = new ethers.Contract(
  process.env.TOKEN_ADDRESS,
  tokenAbi2,
  wallet2
);

async function lockToken() {
  let txRecipt;
  let startBlockNumber;
  let arg = [];

  // try {
  //   const reponse = await axios.get("http://localhost:3000/number");

  //   startBlockNumber = reponse.data.letestBlockNumber;
  // } catch (error) {
  //   console.log("Error during data fetching: ", error);
  //   return;
  // }

  // try {
  //   const fillter = await lockContract.filters.LockEvent();
  //   const letestEvnets = await sepoliaRpc.getBlockNumber();
  //   let events = await lockContract.queryFilter(
  //     fillter,
  //     startBlockNumber,
  //     letestEvnets
  //   );

  //   // events = [...events , ...events];

  //   console.log("event length", events.length);

  //   // async function hello(i) {
  //   //   const mintAmount = ethers.formatUnits(events[i].args[1], 18) / 10;

  //   //   const txResponse = await mintContract.mint(
  //   //     events[i].args[0],
  //   //     ethers.parseEther(mintAmount.toString())
  //   //   );

  //   //   const txRecipt = await txResponse.wait();
  //   //   if (txRecipt.status === 1) {
  //   //     console.log(
  //   //       mintAmount,
  //   //       "Tokens minted successfully to ",
  //   //       events[i].args[0]
  //   //     );
  //   //   } else {
  //   //     console.log("Transaction failed for minting tokens.");
  //   //   }

  //   //   await delay();

  //   // }

  //   // for (let i = 0; i < events.length; i++) {
  //   //   await hello(i);
  //   // }

  //   for (let i = 0; i < events.length; i++) {
  //     arg[i] = {
  //       to: events[i].args[0],
  //       amount: ethers.parseEther(
  //         (ethers.formatUnits(events[i].args[1], 18) / 10).toString()
  //       ),
  //     };

  //     if (i == events.length - 1) {
  //       try {
  //         const txResponse = await mintContract.bunchMint(arg);
  //         const txRecipt = await txResponse.wait();
  //         if (txRecipt.status === 1) {
  //           console.log("Tokens minted successfully in bunch.");
  //         } else {
  //           console.log("Transaction failed for bunch minting tokens.");
  //         }
  //       } catch (err) {
  //         console.log("Error during bunching tokens: ", err);
  //       }
  //     }
  //   }

  //   console.log("Start Block Number: ", startBlockNumber);
  //   console.log("Latest Block Number: ", letestEvnets);
  // } catch (err) {
  //   console.log("Error during getting Events ", err);
  // }

  //  try {
  //   const fillter = await lockContract.filters.LockEvent();
  //   const letestEvnets = await sepoliaRpc.getBlockNumber();
  //   let events = await lockContract.queryFilter(
  //     fillter,
  //     startBlockNumber,
  //     letestEvnets  
  //   );

  //   // events = [...events , ...events];

  //   console.log("event length", events.length);

  //   // async function hello(i) {
  //   //   const mintAmount = ethers.formatUnits(events[i].args[1], 18) / 10;

  //   //   const txResponse = await mintContract.mint(
  //   //     events[i].args[0],
  //   //     ethers.parseEther(mintAmount.toString())
  //   //   );

  //   //   const txRecipt = await txResponse.wait();
  //   //   if (txRecipt.status === 1) {
  //   //     console.log(
  //   //       mintAmount,
  //   //       "Tokens minted successfully to ",
  //   //       events[i].args[0]
  //   //     );
  //   //   } else {
  //   //     console.log("Transaction failed for minting tokens.");
  //   //   }

  //   //   await delay();

  //   // }

  //   // for (let i = 0; i < events.length; i++) {
  //   //   await hello(i);
  //   // }

  //   for (let i = 0; i < events.length; i++) {
  //     arg[i] = {
  //       to: events[i].args[0],
  //       amount: ethers.parseEther(
  //         (ethers.formatUnits(events[i].args[1], 18) / 10).toString()
  //       ),
  //     };

  //     if (i == events.length - 1) {
  //       try {
  //         const txResponse = await mintContract.bunchMint(arg);
  //         const txRecipt = await txResponse.wait();
  //         if (txRecipt.status === 1) {
  //           for(let i = 0; i < events.length ; i++){
  //             await lockContract.updateMemo(events[i][2]);
  //           }

  //           console.log("Tokens minted successfully in bunch.");
  //         } else {
  //           console.log("Transaction failed for bunch minting tokens.");
  //         }
  //       } catch (err) {
  //         console.log("Error during bunching tokens: ", err);
  //       }
  //     }
  //   }

  //   console.log("Start Block Number: ", startBlockNumber);
  //   console.log("Latest Block Number: ", letestEvnets);
  // } catch (err) {
  //   console.log("Error during getting Events ", err);
  // }

  const resiptes = await lockContract.getResiptes();

  console.log("resiptes = " , await resiptes);
}

lockToken();

lockContract.on("LockEvent", async (userAddress, amount , resipteId) => {
  try {
    mintAmount = Number(ethers.formatUnits(amount, 18)) / 10;
    const txResponse = await mintContract.mint(
      userAddress,
      ethers.parseEther(mintAmount.toString())
    );

    let txResipteForPost = await txResponse.wait();

    if (ethers.toNumber(txResipteForPost.status) == 1) {
       
      await lockContract.updateMemo(resipteId);

      const stutes = await lockContract.getMemoStutes(resipteId);

      console.log("stutes" , await stutes );
      
      
      // await axios.post("http://localhost:3000/user-tx-status", {
      //   userAddress,
      //   amount: mintAmount,
      //   status: "completed",
      //   blockNumber: ethers.toNumber(txResipteForPost.blockNumber),
      //   txHash: txResipteForPost.hash,
      // });
    } 

    console.log(mintAmount, "Tokens minted successfully to ", userAddress);
  } catch (error) {
    console.error("Error minting tokens:", error);
  }

  try {
    const txResponse = await lockContract.withdraw(ethers.parseEther("0.00001"));
    const txResipt = await txResponse.wait();

    if(txResipt.status == 1){
      console.log("Token widrawed secussfully");
    } else {
      console.log("Token widrawal unsecusfull");
    }
  } catch (error) {
    console.error("Error withdrawing tokens from lock contract:", error);
  }
});

process.on("SIGINT", async () => {
  const lastBlockNumber = await sepoliaRpc.getBlockNumber();

  // axios.post("http://localhost:3000/number", {
  //   letestBlockNumber: lastBlockNumber,
  // });
  console.log("hello world");

  await setTimeout(() => {
    process.exit(0);
  }, 1000);
});
 