const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting", function () {
  let voting;
  let owner;
  let voter1;
  let voter2;

  beforeEach(async function () {
    [owner, voter1, voter2] =
      await ethers.getSigners();

    const Voting =
      await ethers.getContractFactory(
        "Voting"
      );

    voting = await Voting.deploy();

    await voting.waitForDeployment();
  });

  it("Creates proposal", async function () {
    await expect(
      voting.createProposal(
        "Increase community fund"
      )
    )
      .to.emit(voting, "ProposalCreated")
      .withArgs(
        1,
        "Increase community fund"
      );

    expect(
      await voting.proposalCount()
    ).to.equal(1);
  });

  it("Rejects empty proposal", async function () {
    await expect(
      voting.createProposal("")
    ).to.be.revertedWith(
      "Description required"
    );
  });

  it("Allows voting", async function () {
    await voting.createProposal(
      "Proposal A"
    );

    await expect(
      voting.connect(voter1).vote(1)
    )
      .to.emit(voting, "VoteCast")
      .withArgs(
        1,
        voter1.address
      );

    const proposal =
      await voting.proposals(1);

    expect(
      proposal.voteCount
    ).to.equal(1);
  });

  it("Prevents double voting", async function () {
    await voting.createProposal(
      "Proposal A"
    );

    await voting.connect(voter1).vote(1);

    await expect(
      voting.connect(voter1).vote(1)
    ).to.be.revertedWith(
      "Already voted"
    );
  });

  it("Rejects invalid proposal", async function () {
    await expect(
      voting.connect(voter1).vote(999)
    ).to.be.revertedWith(
      "Proposal not found"
    );
  });

  it("Owner can close proposal", async function () {
    await voting.createProposal(
      "Proposal A"
    );

    await voting.closeProposal(1);

    const proposal =
      await voting.proposals(1);

    expect(
      proposal.active
    ).to.equal(false);
  });

  it("Cannot vote after proposal is closed", async function () {
    await voting.createProposal(
      "Proposal A"
    );

    await voting.closeProposal(1);

    await expect(
      voting.connect(voter1).vote(1)
    ).to.be.revertedWith(
      "Proposal closed"
    );
  });

  it("Non-owner cannot close proposal", async function () {
    await voting.createProposal(
      "Proposal A"
    );

    await expect(
      voting
        .connect(voter1)
        .closeProposal(1)
    ).to.be.reverted;
  });
});