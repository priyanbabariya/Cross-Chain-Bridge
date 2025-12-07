import { Contract, ethers } from "ethers";
import { tokenAbi } from "../tokenAbi.ts";
import { lockAbi } from "../lockAbi.ts";
import { breakAbi } from "../break.ts";
import { useEffect } from "react";
import axois from "axios";

function Lock() {
  const TOKEN_ADDRESS = "0x80251C30b5Aab428a0d11e5d3aA5f184fc23B064";
  const LOCK_ADDRESS = "0x995a2b577de8398C866f892DC8787CD4d542dD8b";
  const BREAK_ADDRESS = "0xCC8f2e399FFBa5D7885069210318C7B7028EA3C2";
  let provider, signer, tokenContrect, lockContract, breakContrect;

  useEffect(() => {
    console.log("Lock component mounted");
    initContrect();
  }, []);

  async function initContrect() {
    try {
      provider = new ethers.BrowserProvider(window.ethereum);
      signer = await provider.getSigner();

      tokenContrect = new Contract(TOKEN_ADDRESS, tokenAbi, signer);
      lockContract = new Contract(LOCK_ADDRESS, lockAbi, signer);
      breakContrect = new Contract(BREAK_ADDRESS, breakAbi, signer);
    } catch (err) {
      console.log("error during connecting user wallet", err);
    }
  }

  async function Emit() {
    let txresponse;

    try {
      txresponse = await tokenContrect.approve(
        LOCK_ADDRESS,
        ethers.parseEther("1000")
      );
    } catch (error) {
      console.error("Error approving token:", error);
      return;
    }

    try {
      const txReceipt = await txresponse.wait();

      if (txReceipt.status === 1) {
        const tokenAlloance = await tokenContrect.allowance(
          signer.address,
          LOCK_ADDRESS
        );
        console.log("Allowance: ", ethers.formatEther(tokenAlloance));
        console.log("lockContract: ", lockContract);
        const txReponse = await lockContract.LockToken(
          ethers.parseUnits("1000", 18),
          { value: ethers.parseEther("0.00001") }
        );

        const txReceipt = await txReponse.wait();
        if (txReceipt.status === 1) {
          alert("Lock Token Transaction successful");
          // await axois.post("http://localhost:3000/user-tx-status", {
          //   userAddress: signer.address,
          //   amount: 1000,
          //   status: "pending",
          //   blockNumber: ethers.toNumber(txReceipt.blockNumber),
          //   txHash: txReceipt.hash,
          // });
        } else {
          console.error("Transaction failed");
        }
      }
    } catch (error) {
      console.error("Error from locking token:", error);
      return;
    }
  }

  async function breakBridge() {
    
  }

  return (
    <>
      <button onClick={() => Emit()}>Emit</button>
      <button onClick={() => breakBridge()}>break</button>
    </>
  );
}

export default Lock;
