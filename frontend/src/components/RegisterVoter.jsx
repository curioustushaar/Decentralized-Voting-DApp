// ============================================================
// RegisterVoter Component
// Allows the Election Commission (contract owner) to register
// a voter with their Ethereum address and age.
// ============================================================

import React, { useState } from "react";

/**
 * @param {Contract} contract - ethers.js Contract instance
 */
export default function RegisterVoter({ contract }) {
  const [voterAddress, setVoterAddress] = useState("");
  const [voterAge, setVoterAge] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Calls registerVoter(address, uint) on the smart contract
  const handleRegister = async (e) => {
    e.preventDefault();

    // Basic client-side validation
    if (!voterAddress.trim() || !voterAge) return;
    if (Number(voterAge) < 18) {
      setMessage({ text: "Voter must be at least 18 years old.", type: "error" });
      return;
    }

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const tx = await contract.registerVoter(voterAddress.trim(), Number(voterAge));
      setMessage({ text: "Transaction sent! Waiting for confirmation…", type: "info" });

      await tx.wait();
      setMessage({
        text: `Voter ${voterAddress.trim().slice(0, 6)}...${voterAddress.trim().slice(-4)} registered!`,
        type: "success",
      });
      setVoterAddress("");
      setVoterAge("");
    } catch (err) {
      console.error(err);
      const reason =
        err?.reason || err?.data?.message || err?.message || "Transaction failed";
      setMessage({ text: reason, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🗳️ Register Voter</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Voter address (0x…)"
          value={voterAddress}
          onChange={(e) => setVoterAddress(e.target.value)}
          disabled={loading}
        />
        <input
          type="number"
          placeholder="Voter age"
          value={voterAge}
          onChange={(e) => setVoterAge(e.target.value)}
          min="1"
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading || !voterAddress.trim() || !voterAge}
        >
          {loading ? "Registering…" : "Register Voter"}
        </button>
      </form>

      {message.text && <p className={`msg ${message.type}`}>{message.text}</p>}
    </div>
  );
}
