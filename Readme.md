# 🗳️ Decentralized Voting System

A decentralized governance application built on Ethereum that allows users to create proposals, vote transparently, and view voting results on-chain.

## 🚀 Features

* Create new voting proposals
* Vote on active proposals
* Prevent double voting
* Close proposals (Owner only)
* View proposal status and vote counts
* MetaMask wallet integration
* Deployed on Ethereum Sepolia Testnet
* Responsive React frontend

---

## 🛠️ Tech Stack

### Smart Contract

* Solidity ^0.8.20
* OpenZeppelin Contracts
* Hardhat

### Frontend

* React
* Ethers.js v6
* Tailwind CSS

### Blockchain

* Ethereum Sepolia Testnet
* MetaMask

---

## 📂 Project Structure

```text
decentralized-voting/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── contract.js
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── smart-contract/
│   ├── contracts/
│   │   └── Voting.sol
│   ├── scripts/
│   │   └── deploy.js
│   ├── test/
│   │   └── Voting.test.js
│   ├── hardhat.config.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

---

## 📜 Smart Contract

### Voting.sol

The smart contract supports:

### createProposal()

Creates a new proposal.

```solidity
createProposal(string memory description)
```

### vote()

Allows users to vote once per proposal.

```solidity
vote(uint256 proposalId)
```

### closeProposal()

Closes an active proposal.

```solidity
closeProposal(uint256 proposalId)
```

### getProposal()

Returns proposal details.

```solidity
getProposal(uint256 proposalId)
```

---

## 🔒 Security Features

* Prevents duplicate voting
* Validates proposal existence
* Only the owner can close proposals
* Emits events for transparency
* Uses OpenZeppelin Ownable

---

## 📢 Events

### ProposalCreated

```solidity
event ProposalCreated(
    uint256 proposalId,
    string description
);
```

### VoteCast

```solidity
event VoteCast(
    uint256 proposalId,
    address voter
);
```

---

## 🧪 Testing

Run Hardhat tests:

```bash
cd smart-contract
npx hardhat test
```

Test coverage includes:

* Proposal creation
* Voting functionality
* Double vote prevention
* Invalid proposal handling
* Proposal closing
* Owner permissions

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/decentralized-voting.git
cd decentralized-voting
```

---

## Smart Contract Setup

```bash
cd smart-contract
npm install
```

Create `.env`

```env
SEPOLIA_RPC_URL=YOUR_RPC_URL
PRIVATE_KEY=YOUR_WALLET_PRIVATE_KEY
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_API_KEY
```

Compile contract:

```bash
npx hardhat compile
```

Run tests:

```bash
npx hardhat test
```

Deploy:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🌐 Deployed Contract

Network: Ethereum Sepolia Testnet

Contract Address:

```text
0x0905546a52Ec4a192268eAB1B529F7ae60325047
```

---

## 🎯 How It Works

1. Connect MetaMask wallet.
2. Create a proposal.
3. Community members vote.
4. Votes are recorded on-chain.
5. The owner can close the proposal.
6. Results remain publicly verifiable.

---

## 📸 Screenshots

Add screenshots here before submission:

* Dashboard
* Create Proposal
* Voting
* Closed Proposal
* MetaMask Transaction

---

## 👨‍💻 Author

Vishal Mathuri

Blockchain Developer

### Skills

* Solidity
* Ethereum
* Smart Contracts
* Hardhat
* React
* Ethers.js
* Web3 Development

---

## 📄 License

MIT License
