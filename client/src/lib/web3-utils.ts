import type { MeatToken, NFT, LiquidityPool, Transaction, FarmingPosition, CrossChainBridge } from "@shared/schema";
import { useAccount } from 'wagmi';

// Mock Web3 data utilities for development
const MOCK_WALLET = "0x742d35Cc6634C0532925a3b844Bc91e7b1d3C2b4";

export function useWalletAddress() {
  const { address } = useAccount();
  return address || MOCK_WALLET;
}

export const getMockMeatBalance = (): MeatToken => ({
  address: "0x1234567890123456789012345678901234567890",
  symbol: "MEAT",
  name: "Meme Eater",
  decimals: 18,
  totalSupply: "21000000000000000000000000",
  balance: "15234500000000000000000",
  chainId: 1,
});

export const getMockNFTs = (): NFT[] => [
  {
    tokenId: "1",
    address: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
    owner: MOCK_WALLET,
    meatMinted: "1000000000000000000000",
    floorValue: "2500000000000000000000",
    timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    tokenId: "2",
    address: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
    owner: MOCK_WALLET,
    meatMinted: "1000000000000000000000",
    floorValue: "2500000000000000000000",
    timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    tokenId: "3",
    address: "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd",
    owner: MOCK_WALLET,
    meatMinted: "1000000000000000000000",
    floorValue: "2500000000000000000000",
    timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
];

export const getMockLiquidityPools = (): LiquidityPool[] => [
  {
    address: "0x1111111111111111111111111111111111111111",
    token0: "MEAT",
    token1: "WETH",
    reserve0: "5000000000000000000000000",
    reserve1: "2500000000000000000000",
    liquidity: "3535533905932737622",
    taxCollected: "52500000000000000000000",
  },
  {
    address: "0x2222222222222222222222222222222222222222",
    token0: "MEAT",
    token1: "USDC",
    reserve0: "3000000000000000000000000",
    reserve1: "7500000000000000000000000",
    liquidity: "4743416490252223600",
    taxCollected: "31500000000000000000000",
  },
];

export const getMockTransactions = (): Transaction[] => [
  {
    hash: "0xabcd1234abcd1234abcd1234abcd1234abcd1234abcd1234abcd1234abcd1234",
    from: MOCK_WALLET,
    to: "0x1234567890123456789012345678901234567890",
    type: "mint",
    amount: "1000000000000000000000",
    timestamp: Date.now() - 5 * 60 * 1000,
    chainId: 1,
    status: "confirmed",
  },
  {
    hash: "0xef121111111111111111111111111111111111111111111111111111111111111",
    from: MOCK_WALLET,
    to: "0x2222222222222222222222222222222222222222",
    type: "liquidity",
    amount: "500000000000000000000",
    timestamp: Date.now() - 15 * 60 * 1000,
    chainId: 1,
    status: "confirmed",
  },
  {
    hash: "0x9999999999999999999999999999999999999999999999999999999999999999",
    from: MOCK_WALLET,
    to: MOCK_WALLET,
    type: "stake",
    amount: "5000000000000000000000",
    timestamp: Date.now() - 1 * 60 * 60 * 1000,
    chainId: 1,
    status: "pending",
  },
];

export const getMockFarmingPositions = (): FarmingPosition[] => [
  {
    id: "farm-1",
    owner: MOCK_WALLET,
    stakedAmount: "5000000000000000000000",
    rewardDebt: "125000000000000000000",
    harvestedRewards: "342500000000000000000",
    depositTime: Date.now() - 30 * 24 * 60 * 60 * 1000,
    apy: "245.67",
  },
  {
    id: "farm-2",
    owner: MOCK_WALLET,
    stakedAmount: "2500000000000000000000",
    rewardDebt: "62500000000000000000",
    harvestedRewards: "98750000000000000000",
    depositTime: Date.now() - 14 * 24 * 60 * 60 * 1000,
    apy: "189.34",
  },
];

export const getMockCrossChainBridges = (): CrossChainBridge[] => [
  {
    id: "bridge-1",
    sourceChain: 1,
    destChain: 137,
    amount: "1000000000000000000000",
    status: "completed",
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    txHash: "0xabcd1234abcd1234abcd1234abcd1234abcd1234abcd1234abcd1234abcd1234",
  },
  {
    id: "bridge-2",
    sourceChain: 137,
    destChain: 42161,
    amount: "500000000000000000000",
    status: "relaying",
    timestamp: Date.now() - 30 * 60 * 1000,
    txHash: "0xef121111111111111111111111111111111111111111111111111111111111111",
  },
];

export const formatAddress = (address: string, chars = 4): string => {
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`;
};

export const formatTokenAmount = (amount: string, decimals = 18, maxDecimals = 2): string => {
  const num = parseFloat(amount) / Math.pow(10, decimals);
  return num.toLocaleString("en-US", { maximumFractionDigits: maxDecimals });
};

export const getChainName = (chainId: number): string => {
  const chains: Record<number, string> = {
    1: "Ethereum",
    137: "Polygon",
    42161: "Arbitrum",
    10: "Optimism",
    43114: "Avalanche",
    14: "Flare",
    114: "Flare Testnet",
  };
  return chains[chainId] || "Unknown";
};

export const getChainColor = (chainId: number): string => {
  const colors: Record<number, string> = {
    1: "bg-blue-500",
    137: "bg-purple-500",
    42161: "bg-red-500",
    10: "bg-red-600",
    43114: "bg-red-700",
    14: "bg-orange-500",
    114: "bg-orange-400",
  };
  return colors[chainId] || "bg-gray-500";
};
