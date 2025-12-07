const { ethers } = require("ethers");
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

function delay() {
  return new Promise((res) => setTimeout(res, 10000));
}

async function lockToken() {
  try {
    let txRecipt = [];
    let txResponse = [];
    let txResponseForLock = [];
    let txResiptForLock = [];

    async function hello(i) {
      if (txResiptForLock[i - 1]?.status == 1 || i == 0) {
        try {
          txResponse[i] = await tokenContract.approve(
            process.env.LOCK_ADDRESS,
            ethers.parseUnits("2000", 18)
          );
          console.log("Token approved for locking.");
          try {
            // console.log(txResponse[i])
            txRecipt[i] = await txResponse[i].wait();
          } catch (error) {
            console.error("Error waiting for transaction receipt:", error);
            return;
          }
        } catch (error) {
          console.error("Error approving token:", error);
        }
      }

      if (txRecipt[i].status == 1) {
        try {
          const amount = ethers.formatUnits(
            await tokenContract.allowance(
              "0x3533192C996AbC524Fe6acE6A99f99f8A3528d7e",
              process.env.LOCK_ADDRESS
            )
          );

          console.log(amount, "Allowance for locking token: ");
          console.log("Locking token with address:", process.env.LOCK_ADDRESS);
          if (i != 5) {
            txResponseForLock[i] = await lockContract.LockToken(
              ethers.parseUnits("2000", 18),
              {
                value: ethers.parseEther("0.001"),
              }
            );

            txResiptForLock[i] = await txResponseForLock[i].wait();
          } else {
            txResponseForLock[i] = await lockContract.LockToken(
              ethers.parseUnits("1", 18),
              {
                value: ethers.parseEther("0.001"),
              }
            );

            txResiptForLock[i] = await txResponseForLock[i].wait();
          }
          if (txResiptForLock[i].status == 1) {
            console.log("Token locked successfully.");
            // await axios.post("http://localhost:3000/user-tx-status", {
            //   userAddress: "0x3533192C996AbC524Fe6acE6A99f99f8A3528d7e",
            //   amount: 1000,
            //   status: "pending",
            //   blockNumber: ethers.toNumber(txResiptForLock[i].blockNumber),
            //   txHash: txResiptForLock[i].hash,
            // });
          }

          const balance = await tokenContract.balanceOf(
            "0x717B2a8a574E2BEB6c07939a0c12A9fBF111CBE0"
          );
          console.log("Locked token balance:", ethers.formatUnits(balance, 18));
        } catch (error) {
          console.error("Error locking token:", error);
        }
      }
    }

    for (let i = 0; i < 100; i++) {
      await hello(i);
      console.log(i, "transection Conformed");
    }
  } catch (error) {
    console.log("error during testing: ", error);
  }
}

lockToken();
