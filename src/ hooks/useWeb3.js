import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { HARDHAT_CHAIN_ID, RPC_URL } from "../utils/Constants";

export const useWeb3 = () => {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Check if MetaMask is installed
  const hasMetaMask = useCallback(() => {
    return typeof window !== "undefined" && window.ethereum;
  }, []);

  // Connect Wallet
  const connectWallet = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (!hasMetaMask()) {
        throw new Error("MetaMask tidak terinstall");
      }

      const { ethereum } = window;
      const accounts = await ethereum.request({
        method: "eth_requestAccounts",
      });

      const provider = new ethers.BrowserProvider(ethereum);
      const signer = await provider.getSigner();
      const network = await provider.getNetwork();

      setAccount(accounts[0]);
      setProvider(provider);
      setSigner(signer);
      setChainId(Number(network.chainId));
      setIsConnected(true);

      // Listen to account changes
      ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          disconnectWallet();
        }
      });

      // Listen to chain changes
      ethereum.on("chainChanged", () => {
        window.location.reload();
      });
    } catch (err) {
      setError(err.message);
      console.error("Error connecting wallet:", err);
    } finally {
      setLoading(false);
    }
  }, [hasMetaMask]);

  // Disconnect Wallet
  const disconnectWallet = useCallback(() => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setChainId(null);
    setIsConnected(false);
  }, []);

  // Switch Network
  const switchNetwork = useCallback(async () => {
    try {
      if (!hasMetaMask()) throw new Error("MetaMask tidak terinstall");

      const { ethereum } = window;
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${HARDHAT_CHAIN_ID.toString(16)}` }],
      });
    } catch (err) {
      if (err.code === 4902) {
        // Chain belum ditambahkan
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: `0x${HARDHAT_CHAIN_ID.toString(16)}`,
                chainName: "Hardhat Local",
                rpcUrls: [RPC_URL],
                nativeCurrency: {
                  name: "ETH",
                  symbol: "ETH",
                  decimals: 18,
                },
              },
            ],
          });
        } catch (addErr) {
          setError("Gagal menambahkan network");
        }
      } else {
        setError("Gagal switch network");
      }
    }
  }, [hasMetaMask]);

  return {
    account,
    provider,
    signer,
    chainId,
    isConnected,
    loading,
    error,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    hasMetaMask: hasMetaMask(),
  };
};