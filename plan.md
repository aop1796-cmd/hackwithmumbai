# Blockchain Implementation Plan: MetaMask, Base Sepolia, UGF & ethers.js

This document outlines the strategy for implementing a gasless Web3 experience using **MetaMask**, **Base Sepolia**, **UGF (Universal Gas Framework)**, and **ethers.js**.

---

## 1. Technology Roles

| Component | Responsibility |
| :--- | :--- |
| **MetaMask** | User wallet, identity provider, and transaction signing. |
| **Base Sepolia** | The target Layer 2 testnet for low-cost, fast transactions. |
| **ethers.js (v6)** | Library to interact with the blockchain, manage providers, and encode transactions. |
| **UGF** | Relayer service that pays gas fees (ETH) in exchange for user payment in MockUSD. |

---

## 2. Implementation Strategy

### Phase 1: Wallet Connection (MetaMask + ethers.js)
- **Goal**: Allow users to connect their wallet and detect their address.
- **Tools**: `ethers.BrowserProvider`, `eth_requestAccounts`.
- **Implementation**: Handled in `hooks/useWallet.ts`.
  - Initialize `BrowserProvider` using `window.ethereum`.
  - Request accounts and store the first address in state.
  - Listen for `accountsChanged` and `chainChanged` events to keep UI in sync.

### Phase 2: Network Management (Base Sepolia)
- **Goal**: Ensure the user is on the correct network (Base Sepolia).
- **Network ID**: `84532` (0x14a34).
- **Implementation**: 
  - Define configuration in `utils/chainConfig.ts`.
  - Use `wallet_switchEthereumChain` to prompt users to switch.
  - If network is missing, use `wallet_addEthereumChain` to add Base Sepolia automatically.

### Phase 3: Contract Interaction (ethers.js)
- **Goal**: Interface with the `CampusPass` NFT contract.
- **Implementation**: 
  - Use `ethers.Contract` with the ABI and address defined in `lib/contract.ts`.
  - For gasless transactions, we do **not** call `contract.mint()` directly. Instead, we encode the function data.

### Phase 4: Gasless Flow (UGF Integration)
- **Goal**: Execute transactions without the user needing ETH for gas.
- **Implementation**: 
  1. **Prepare Data**: Encode the `mint` function call using `ethers.Interface.encodeFunctionData`.
  2. **Relay**: Send the encoded data + user address to the `UGFClient` in `lib/ugf.ts`.
  3. **Relayer Action**: The UGF relayer receives the request, wraps it in a transaction, pays the gas fee on Base Sepolia, and submits it.
  4. **Confirmation**: Return the transaction hash to the frontend for tracking.

---

## 3. Implementation Files

| File | Description | Status |
| :--- | :--- | :--- |
| `utils/chainConfig.ts` | Base Sepolia RPC, Explorer, and Chain ID config. | ✅ Ready |
| `hooks/useWallet.ts` | MetaMask connection logic using ethers.js. | ✅ Ready |
| `lib/ugf.ts` | SDK wrapper for UGF Relayer communication. | ✅ Ready |
| `hooks/useMint.ts` | Orchestrates the gasless minting workflow. | ✅ Ready |
| `lib/contract.ts` | ABI and deployment address for CampusPass. | ✅ Ready |

---

## 4. How to Use

### Connecting Wallet
```tsx
const { connect, address, status } = useWallet();

return (
  <button onClick={connect}>
    {status === 'connected' ? address : 'Connect MetaMask'}
  </button>
);
```

### Gasless Minting
```tsx
const { mintBadge, loading, txHash } = useMint();

const handleMint = async () => {
  await mintBadge({
    name: "John Doe",
    event: "Hackto Mumbai",
    achievement: "Web3 Pioneer"
  });
};
```

---

## 5. Verification Plan

1. **MetaMask**: Verify that clicking connect opens the MetaMask extension.
2. **Network**: Verify that the app prompts to switch to **Base Sepolia** if on Mainnet or Goerli.
3. **Ethers.js**: Verify that the provider correctly reads the user's balance and address.
4. **UGF**: Verify that the minting process succeeds even if the user has **0 ETH** in their wallet (MockUSD balance required).
