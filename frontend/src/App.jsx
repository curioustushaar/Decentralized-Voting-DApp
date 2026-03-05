// ============================================================
// App Component — Root of the Voting DApp
// Orchestrates wallet connection and renders all feature
// sections. Sections are disabled until the wallet is connected.
// ============================================================

import React from "react";
import { useWallet } from "./hooks/useWallet";
import ConnectWallet from "./components/ConnectWallet";
import RegisterParty from "./components/RegisterParty";
import RegisterVoter from "./components/RegisterVoter";
import VotingSection from "./components/VotingSection";
import ResultSection from "./components/ResultSection";
import { CONTRACT_ADDRESS } from "./config/contract";
import "./App.css";

export default function App() {
  // Custom hook manages wallet state & contract instance
  const { account, contract, loading, error, connectWallet } = useWallet();

  return (
    <div className="app">
      {/* ---------- Header ---------- */}
      <header className="header">
        <h1>🗳️ Decentralized Voting DApp</h1>
        <p className="subtitle">Powered by Ethereum · Sepolia Testnet</p>
      </header>

      {/* ---------- Main Content ---------- */}
      <main className="main">
        {/* Wallet connection — always visible */}
        <ConnectWallet
          account={account}
          loading={loading}
          error={error}
          onConnect={connectWallet}
        />

        {/* Feature sections — only shown after wallet is connected */}
        {contract ? (
          <>
            <div className="grid">
              <RegisterParty contract={contract} />
              <RegisterVoter contract={contract} />
            </div>
            <div className="grid">
              <VotingSection contract={contract} />
              <ResultSection contract={contract} />
            </div>
          </>
        ) : (
          <div className="card placeholder-card">
            <p>Connect your MetaMask wallet to interact with the Election contract.</p>
          </div>
        )}
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <p>
          Contract:{" "}
          <a
            href={`https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTRACT_ADDRESS.slice(0, 6)}…{CONTRACT_ADDRESS.slice(-4)}
          </a>
        </p>
      </footer>
    </div>
  );
}
