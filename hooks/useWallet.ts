/**
 * @file hooks/useWallet.ts
 * @description Wallet hook to manage MetaMask connectivity, Base Sepolia network switching, and Sandbox mode persistent states.
 */

import { useState, useEffect, useCallback } from 'react';
import { BASE_SEPOLIA_CHAIN_ID, BASE_SEPOLIA_HEX, CHAIN_CONFIG } from '@/utils/chainConfig';

export function useWallet() {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [chainId, setChainId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSandboxMode, setIsSandboxMode] = useState<boolean>(false);

  // Initialize wallet and sandbox states from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedSandbox = localStorage.getItem('campuspass_sandbox_active');
      if (storedSandbox === 'true') {
        setIsSandboxMode(true);
        setAddress('0x5A7D35Cc6634c0532925A3B844bC454E4438f44E');
        setIsConnected(true);
        return;
      }

      // Check MetaMask if available
      const checkMetaMaskConnection = async () => {
        // @ts-ignore
        if (window.ethereum) {
          try {
            // @ts-ignore
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });
            if (accounts.length > 0) {
              setAddress(accounts[0]);
              setIsConnected(true);
              // @ts-ignore
              const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
              setChainId(parseInt(chainIdHex, 16));
            }
          } catch (err: any) {
            console.error('Error checking MetaMask connection:', err);
          }
        }
      };
      checkMetaMaskConnection();
    }
  }, []);

  // Listen for MetaMask events
  useEffect(() => {
    // @ts-ignore
    if (typeof window !== 'undefined' && window.ethereum && !isSandboxMode) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          setIsConnected(true);
        } else {
          setAddress(null);
          setIsConnected(false);
        }
      };

      const handleChainChanged = (chainIdHex: string) => {
        setChainId(parseInt(chainIdHex, 16));
      };

      // @ts-ignore
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      // @ts-ignore
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        // @ts-ignore
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        // @ts-ignore
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [isSandboxMode]);

  // Connect MetaMask Wallet
  const connect = useCallback(async () => {
    // @ts-ignore
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install MetaMask to interact with live blockchain features.');
      return;
    }

    setIsConnecting(true);
    setError(null);
    setIsSandboxMode(false);
    localStorage.removeItem('campuspass_sandbox_active');

    try {
      // @ts-ignore
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAddress(accounts[0]);
      setIsConnected(true);

      // @ts-ignore
      const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });
      const currentChainId = parseInt(chainIdHex, 16);
      setChainId(currentChainId);

      // Attempt auto-switch if not on Base Sepolia
      if (currentChainId !== BASE_SEPOLIA_CHAIN_ID) {
        await switchChain();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect MetaMask');
      setIsConnected(false);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Switch to Base Sepolia testnet
  const switchChain = useCallback(async () => {
    // @ts-ignore
    if (!window.ethereum) return;
    try {
      // @ts-ignore
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: BASE_SEPOLIA_HEX }],
      });
      setChainId(BASE_SEPOLIA_CHAIN_ID);
    } catch (switchError: any) {
      // Chain not added to metamask
      if (switchError.code === 4902) {
        try {
          // @ts-ignore
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [CHAIN_CONFIG],
          });
          setChainId(BASE_SEPOLIA_CHAIN_ID);
        } catch (addError: any) {
          setError(addError.message || 'Failed to add Base Sepolia network');
        }
      } else {
        setError(switchError.message || 'Failed to switch network');
      }
    }
  }, []);

  // Connect mock Sandbox Mode
  const connectSandbox = useCallback(() => {
    setError(null);
    setIsSandboxMode(true);
    localStorage.setItem('campuspass_sandbox_active', 'true');
    setAddress('0x5A7D35Cc6634c0532925A3B844bC454E4438f44E');
    setIsConnected(true);
  }, []);

  // Disconnect active session
  const disconnect = useCallback(() => {
    setAddress(null);
    setIsConnected(false);
    setIsSandboxMode(false);
    localStorage.removeItem('campuspass_sandbox_active');
  }, []);

  // Toggle Sandbox Mode
  const toggleSandboxMode = useCallback(() => {
    if (isSandboxMode) {
      disconnect();
    } else {
      connectSandbox();
    }
  }, [isSandboxMode, connectSandbox, disconnect]);

  return {
    address,
    isConnected,
    isConnecting,
    chainId,
    error,
    isSandboxMode,
    connect,
    disconnect,
    connectSandbox,
    toggleSandboxMode,
    switchChain,
  };
}
