// ============================================================
// VotingSection Component
// Lets a registered voter cast a vote for a party by its
// index in the parties array.
// ============================================================

import React, { useState } from "react";

/**
 * @param {Contract} contract - ethers.js Contract instance
 */
export default function VotingSection({ contract }) {
  const [partyIndex, setPartyIndex] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Calls voting(uint) on the smart contract
  const handleVote = async (e) => {
    e.preventDefault();
    if (partyIndex === "" || Number(partyIndex) < 0) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const tx = await contract.voting(Number(partyIndex));
      setMessage({ text: "Vote submitted! Waiting for confirmation…", type: "info" });

      await tx.wait();
      setMessage({ text: "✅ Vote cast successfully!", type: "success" });
      setPartyIndex("");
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
      <h2>✋ Cast Your Vote</h2>
      <form onSubmit={handleVote}>
        <input
          type="number"
          placeholder="Party index (0, 1, 2…)"
          value={partyIndex}
          onChange={(e) => setPartyIndex(e.target.value)}
          min="0"
          disabled={loading}
        />
        <button
          className="btn btn-accent"
          type="submit"
          disabled={loading || partyIndex === ""}
        >
          {loading ? "Voting…" : "Vote"}
        </button>
      </form>

      {message.text && <p className={`msg ${message.type}`}>{message.text}</p>}
    </div>
  );
}
