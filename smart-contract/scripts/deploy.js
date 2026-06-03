const hre = require("hardhat");

async function main() {
  console.log(
    "Deploying Voting Contract..."
  );

  const Voting =
    await hre.ethers.getContractFactory(
      "Voting"
    );

  const voting =
    await Voting.deploy();

  await voting.waitForDeployment();

  const contractAddress =
    await voting.getAddress();

  console.log(
    "Voting deployed to:",
    contractAddress
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });