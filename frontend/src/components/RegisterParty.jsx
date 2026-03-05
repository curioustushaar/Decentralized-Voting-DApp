// ============================================================
// RegisterParty Component
// Allows the Election Commission (contract owner) to register
// a new political party by name.
// ============================================================

import React, { useState } from "react";

/**
 * @param {Contract} contract - ethers.js Contract instance
 */
export default function RegisterParty({ contract }) {
  const [partyName, setPartyName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Calls registerPoliticalParty(string) on the smart contract
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!partyName.trim()) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      // Send the transaction
      const tx = await contract.registerPoliticalParty(partyName.trim());
      setMessage({ text: "Transaction sent! Waiting for confirmation…", type: "info" });

      // Wait for the transaction to be mined
      await tx.wait();
      setMessage({ text: `Party "${partyName.trim()}" registered successfully!`, type: "success" });
      setPartyName("");
    } catch (err) {
      console.error(err);
      // Extract a readable error reason from the contract revert
      const reason =
        err?.reason || err?.data?.message || err?.message || "Transaction failed";
      setMessage({ text: reason, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🏛️ Register Political Party</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Party name (e.g. Democratic Party)"
          value={partyName}
          onChange={(e) => setPartyName(e.target.value)}
          disabled={loading}
        />
        <button className="btn btn-primary" type="submit" disabled={loading || !partyName.trim()}>
          {loading ? "Registering…" : "Register Party"}
        </button>
      </form>

      {message.text && <p className={`msg ${message.type}`}>{message.text}</p>}
    </div>
  );
}
