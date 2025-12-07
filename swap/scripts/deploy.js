const { ethers } = require("hardhat");

async function main() {
    const Swap = await ethers.getContractFactory("Swap");
    const swap = await Swap.deploy();

    await swap.waitForDeployment();

    console.log("Swap contract deployed to:", swap.target);


    const Lock = await ethers.getContractFactory("Lock");
    const lock = await Lock.deploy(swap.target);

    await lock.waitForDeployment();

    console.log("Lock contract deployed to:", lock.target);
}

main();