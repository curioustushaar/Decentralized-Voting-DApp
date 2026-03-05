// ============================================================
// ResultSection Component
// Fetches and displays the election winner by calling the
// watchResult() view function on the smart contract.
// ============================================================

import React, { useState } from "react";

/**
 * @param {Contract} contract - ethers.js Contract instance
 */
export default function ResultSection({ contract }) {
  const [winner, setWinner] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Calls watchResult() — a view function, so no gas cost
  const handleFetchResult = async () => {
    setLoading(true);
    setMessage({ text: "", type: "" });
    setWinner("");

    try {
      const result = await contract.watchResult();
      if (result) {
        setWinner(result);
      } else {
        setMessage({ text: "No results available yet.", type: "info" });
      }
    } catch (err) {
      console.error(err);
      const reason =
        err?.reason || err?.data?.message || err?.message || "Failed to fetch result";
      setMessage({ text: reason, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card result-card">
      <h2>🏆 Election Result</h2>
      <button
        className="btn btn-secondary"
        onClick={handleFetchResult}
        disabled={loading}
      >
        {loading ? "Fetching…" : "View Result"}
      </button>

      {/* Show the winner with a highlighted banner */}
      {winner && (
        <div className="winner-banner">
          <p>🎉 Winner</p>
          <h3>{winner}</h3>
        </div>
      )}

      {message.text && <p className={`msg ${message.type}`}>{message.text}</p>}
    </div>
  );
}
