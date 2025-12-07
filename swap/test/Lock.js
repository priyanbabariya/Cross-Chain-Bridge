const {
  time,
  loadFixture,
} = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Lock", function () {
  let swap;
  let lock;
  beforeEach(async () => {
    const Swap = await ethers.getContractFactory("Swap");
    swap = await Swap.deploy();

    await swap.waitForDeployment();

    console.log("Swap contract deployed to:", swap.target);

    const Lock = await ethers.getContractFactory("Lock");
    lock = await Lock.deploy(swap.target);

    await lock.waitForDeployment();

    console.log("Lock contract deployed to:", lock.target);
  });

  it("should hello", async () => {
    let [owner, user1, user2] = await ethers.getSigners();

    await swap.approve(lock.target , ethers.parseUnits("1000", 18));
    await lock.LockToken(ethers.parseUnits("1000", 18) , {value: ethers.parseEther("0.01")});

    const balance = await swap.balanceOf(lock.target);

    const resipte = await lock.getResiptes();

    console.log("resiptes" , await resipte);

    console.log("Balance of lock contract:", balance.toString());

  });
});


// 249000
// 296000

// event tx , status , to , amount 