/**
 * @file utils/chainConfig.ts
 * @description Chain configuration details for Base Sepolia.
 */

export const BASE_SEPOLIA_CHAIN_ID = 84532; // 0x14a34 in hex
export const BASE_SEPOLIA_HEX = '0x14a34';

export const CHAIN_CONFIG = {
  chainId: BASE_SEPOLIA_HEX,
  chainName: 'Base Sepolia',
  nativeCurrency: {
    name: 'Sepolia Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://sepolia.base.org'],
  blockExplorerUrls: ['https://sepolia.basescan.org'],
};

export const MOCK_USD_ADDRESS = '0x4386927ED707d8D86A39df5D190E1d003b134C4E'; // Dummy stablecoin
export const BADGE_CONTRACT_ADDRESS = '0x10b7592471676D2545dF20803c73ED2B2a1A0C06'; // Dummy ERC721
