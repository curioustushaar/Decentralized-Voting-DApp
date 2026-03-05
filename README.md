# 🗳️ Decentralized Voting DApp

A full-stack **Decentralized Voting Application** built on Ethereum (Sepolia Testnet) that enables transparent, tamper-proof, and trustless elections using blockchain technology.

> **Live Contract:** [`0x5089e2c8C8B04c79cB31F20F2aB2BDf962671674`](https://sepolia.etherscan.io/address/0x5089e2c8C8B04c79cB31F20F2aB2BDf962671674)

---

## 📌 Problem Statement

Traditional voting systems suffer from:

- **Vote tampering** — centralized databases can be manipulated
- **Double voting** — weak identity verification allows duplicate votes
- **Lack of transparency** — voters cannot independently verify results
- **Single point of failure** — central servers can go down or be compromised

This DApp solves all of these by leveraging **Ethereum smart contracts** where rules are enforced by code, data is immutable, and everything is publicly verifiable.

---

## 🏗️ Architecture

```
┌──────────────────┐        Ethers.js v6        ┌──────────────────┐
│   React Frontend │ ◄────────────────────────►  │  MetaMask Wallet │
│   (Vite + JSX)   │                             │  (Browser)       │
└────────┬─────────┘                             └────────┬─────────┘
         │                                                │
         │  ABI + Contract Address                        │  Signs Txns
         ▼                                                ▼
┌──────────────────────────────────────────────────────────────────┐
│               Sepolia Testnet (Ethereum L1)                     │
│                                                                  │
│   Election.sol @ 0x5089...1674                                   │
│   ├── registerPoliticalParty()   ← only Election Commission     │
│   ├── registerVoter()            ← only Election Commission     │
│   ├── voting()                   ← registered voters only       │
│   └── watchResult()              ← anyone (view, no gas)        │
└──────────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Wallet Connection** | One-click MetaMask integration with auto network switching to Sepolia |
| **Party Registration** | Admin registers political parties (duplicate prevention via hash comparison) |
| **Voter Registration** | Admin registers voters by address with age verification (≥ 18) |
| **Secure Voting** | Registered voters cast exactly one vote — enforced on-chain |
| **Live Results** | Anyone can view the current winner — gas-free `view` function |
| **Role-Based Access** | `onlyElectionCommission` modifier restricts admin functions |
| **Transaction Feedback** | Real-time loading states, success/error messages in the UI |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Smart Contract** | Solidity `^0.8.20` |
| **Development Framework** | Hardhat 3 (Beta) |
| **Frontend** | React 18 + Vite 5 |
| **Blockchain Interaction** | Ethers.js v6 |
| **Wallet** | MetaMask |
| **Network** | Ethereum Sepolia Testnet |
| **Deployment** | Hardhat Ignition |

---

## 📁 Project Structure

```
Decentralized-Voting-DApp/
├── contracts/
│   ├── Voting.sol              # Election smart contract
│   ├── Counter.sol             # Sample contract (Hardhat template)
│   └── Counter.t.sol           # Solidity unit tests
├── frontend/
│   ├── src/
│   │   ├── config/
│   │   │   └── contract.js     # Contract address + ABI configuration
│   │   ├── hooks/
│   │   │   └── useWallet.js    # Custom hook: MetaMask + contract setup
│   │   ├── components/
│   │   │   ├── ConnectWallet.jsx    # Wallet connection UI
│   │   │   ├── RegisterParty.jsx    # Party registration form
│   │   │   ├── RegisterVoter.jsx    # Voter registration form
│   │   │   ├── VotingSection.jsx    # Voting interface
│   │   │   └── ResultSection.jsx    # Election result display
│   │   ├── App.jsx             # Root component
│   │   ├── App.css             # Component styles
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles + CSS variables
│   └── package.json
├── ignition/
│   ├── modules/
│   │   └── DeployElection.ts   # Hardhat Ignition deployment module
│   └── deployments/            # Deployment artifacts & addresses
├── test/
│   └── Counter.ts              # Integration tests
├── scripts/
│   └── send-op-tx.ts           # OP transaction script
├── hardhat.config.ts           # Hardhat configuration
├── .gitignore                  # Ignores .env, node_modules, artifacts
└── README.md
```

---

## 📜 Smart Contract Overview

### `Election.sol`

```solidity
contract Election {
    address public ElectionCommission;    // Contract deployer = admin
    Party[] public parties;               // Array of registered parties
    mapping(address => Voter) public voters;  // Voter registry

    // Admin-only: Register a new political party
    function registerPoliticalParty(string memory _name) public onlyElectionCommission { ... }

    // Admin-only: Register a voter (must be ≥ 18)
    function registerVoter(address _voter, uint _age) public onlyElectionCommission { ... }

    // Voter: Cast a vote for a party by index (one vote per voter)
    function voting(uint _index) public { ... }

    // Anyone: View the current winner (gas-free)
    function watchResult() public view returns (string memory) { ... }
}
```

### Security Mechanisms

| Mechanism | Implementation |
|-----------|---------------|
| **Access Control** | `onlyElectionCommission` modifier restricts admin functions |
| **Double Vote Prevention** | `require(hasVoted == false)` checked before every vote |
| **Age Verification** | `require(age >= 18)` enforced during voter registration |
| **Duplicate Party Check** | `keccak256` hash comparison prevents duplicate party names |
| **Immutability** | Once deployed, contract logic cannot be altered |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MetaMask](https://metamask.io/) browser extension
- Sepolia testnet ETH ([Faucet](https://sepoliafaucet.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/curioustushaar/Decentralized-Voting-DApp.git
cd Decentralized-Voting-DApp
```

### 2. Install Dependencies

```bash
# Root (Hardhat)
npm install

# Frontend (React)
cd frontend
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
ALCHEMY_API_URL=your_alchemy_sepolia_url
PRIVATE_KEY=your_wallet_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

> ⚠️ **Never commit your `.env` file.** It is already listed in `.gitignore`.

### 4. Compile & Deploy Contract

```bash
# Compile
npx hardhat compile

# Deploy to Sepolia
npx hardhat ignition deploy --network sepolia ignition/modules/DeployElection.ts
```

### 5. Run the Frontend

```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser with MetaMask connected to Sepolia.

---

## 🔄 Application Flow

```
1. Deploy Contract
   └── Deployer becomes ElectionCommission (admin)

2. Admin: Register Parties
   └── registerPoliticalParty("BJP")  → parties[0]
   └── registerPoliticalParty("INC")  → parties[1]
   └── registerPoliticalParty("AAP")  → parties[2]

3. Admin: Register Voters
   └── registerVoter(0xABC..., 21)    → voters[0xABC] = {registered, age:21}
   └── registerVoter(0xDEF..., 25)    → voters[0xDEF] = {registered, age:25}

4. Voters: Cast Votes (via their own MetaMask)
   └── voting(0)  → BJP gets +1 vote, voter marked as voted
   └── voting(2)  → AAP gets +1 vote, voter marked as voted

5. Anyone: View Result
   └── watchResult() → returns winner party name
```

---

## 📸 Screenshots

| Connect Wallet | Register Party | Cast Vote | View Result |
|:-:|:-:|:-:|:-:|
| Connect MetaMask & auto-switch to Sepolia | Enter party name & register on-chain | Select party index & submit vote | Fetch winner with one click |

---

## 🧪 Running Tests

```bash
# Run all tests
npx hardhat test

# Run only Solidity tests
npx hardhat test solidity

# Run only Node.js integration tests
npx hardhat test nodejs
```

---

## 🔐 Security Considerations

- **Private keys** are stored in `.env` and excluded from version control
- **Access control** is enforced at the smart contract level — not just the frontend
- **One-vote-per-address** is guaranteed by on-chain state, not client-side checks
- Frontend validation is a UX convenience; **all critical checks happen on-chain**

---

## 🗺️ Roadmap

- [ ] Add event emission for party registration, voter registration, and voting
- [ ] Display list of all registered parties with vote counts
- [ ] Add admin dashboard with voter management
- [ ] Implement time-bound elections (start/end timestamps)
- [ ] Deploy to Ethereum mainnet / Layer 2 (Polygon, Arbitrum)
- [ ] Add IPFS-based party metadata (logo, manifesto)
- [ ] Write comprehensive Solidity unit tests with Foundry

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

**Tushar Kumar**
- GitHub: [@curioustushaar](https://github.com/curioustushaar)

---

<p align="center">
  Built with ❤️ using Solidity, React & Ethers.js
</p>
