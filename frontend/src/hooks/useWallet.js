// ============================================================
// useWallet Hook
// Handles MetaMask wallet connection, network switching to
// Sepolia, and provides an ethers.js Contract instance.
// ============================================================

import { useState, useCallback } from "react";
import { BrowserProvider, Contract } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI, SEPOLIA_CHAIN_ID } from "../config/contract";

/**
 * Custom React hook that manages wallet connection state.
 *
 * Returns:
 *  - account:  The connected wallet address (or null)
 *  - provider: An ethers BrowserProvider instance
 *  - contract: An ethers Contract instance connected to the signer
 *  - loading:  Whether a connection attempt is in progress
 *  - error:    Any error message from the last connection attempt
 *  - connectWallet: Function to trigger wallet connection
 */
export function useWallet() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const connectWallet = useCallback(async () => {
    setError("");
    setLoading(true);

    try {
      // 1. Check if MetaMask is installed
      if (!window.ethereum) {
        throw new Error("MetaMask is not installed. Please install it to continue.");
      }

      // 2. Request account access from MetaMask
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      // 3. Switch to Sepolia testnet if not already on it
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: SEPOLIA_CHAIN_ID }],
        });
      } catch (switchError) {
        // If Sepolia is not added to MetaMask, add it
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: SEPOLIA_CHAIN_ID,
                chainName: "Sepolia Testnet",
                nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
                rpcUrls: ["https://rpc.sepolia.org"],
                blockExplorerUrls: ["https://sepolia.etherscan.io"],
              },
            ],
          });
        } else {
          throw switchError;
        }
      }

      // 4. Create an ethers BrowserProvider wrapping MetaMask
      const browserProvider = new BrowserProvider(window.ethereum);
      const signer = await browserProvider.getSigner();

      // 5. Create a Contract instance connected to the signer (read + write)
      const electionContract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // 6. Update state
      setAccount(accounts[0]);
      setProvider(browserProvider);
      setContract(electionContract);
    } catch (err) {
      console.error("Wallet connection error:", err);
      setError(err.message || "Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  }, []);

  return { account, provider, contract, loading, error, connectWallet };
}
