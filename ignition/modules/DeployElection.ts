import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const VotingModule = buildModule("VotingModule", (m) => {

  // Get the deployer account (first account from Hardhat)
  const initialOwner = m.getAccount(0);

  // Deploy the Voting contract
  const Voting = m.contract("Election",[]);

  return { Voting };
});

export default VotingModule;