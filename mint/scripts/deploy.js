async function main() {
    const Mint = await ethers.getContractFactory("Mint2");
    const mint = await Mint.deploy();

    await mint.waitForDeployment();

    console.log("Mint contract deployed to:", mint.target);
}

main();