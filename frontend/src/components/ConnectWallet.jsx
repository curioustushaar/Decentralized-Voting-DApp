// ============================================================
// ConnectWallet Component
// Renders a "Connect Wallet" button and shows the connected
// wallet address once MetaMask is connected.
// ============================================================

import React from "react";

/**
 * @param {string|null} account  - Connected wallet address
 * @param {boolean}     loading  - Whether connection is in progress
 * @param {string}      error    - Error message (if any)
 * @param {function}    onConnect - Callback to trigger wallet connection
 */
export default function ConnectWallet({ account, loading, error, onConnect }) {
  return (
    <div className="card connect-card">
      <h2>🔗 Wallet Connection</h2>

      {/* Show the connected address or a connect button */}
      {account ? (
        <div className="connected-info">
          <span className="badge success">Connected</span>
          <p className="address" title={account}>
            {/* Show abbreviated address: 0x1234...abcd */}
            {account.slice(0, 6)}...{account.slice(-4)}
          </p>
        </div>
      ) : (
        <button
          className="btn btn-primary"
          onClick={onConnect}
          disabled={loading}
        >
          {loading ? "Connecting…" : "Connect MetaMask"}
        </button>
      )}

      {/* Display error message if any */}
      {error && <p className="msg error">{error}</p>}
    </div>
  );
}
