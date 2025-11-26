import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Web3 Data Schemas (not persisted, for type safety)
export const meatTokenSchema = z.object({
  address: z.string(),
  symbol: z.literal("MEAT"),
  name: z.string(),
  decimals: z.number(),
  totalSupply: z.string(),
  balance: z.string(),
  chainId: z.number(),
});

export const nftSchema = z.object({
  tokenId: z.string(),
  address: z.string(),
  owner: z.string(),
  meatMinted: z.string(),
  floorValue: z.string(),
  timestamp: z.number(),
});

export const liquidityPoolSchema = z.object({
  address: z.string(),
  token0: z.string(),
  token1: z.string(),
  reserve0: z.string(),
  reserve1: z.string(),
  liquidity: z.string(),
  taxCollected: z.string(),
});

export const transactionSchema = z.object({
  hash: z.string(),
  from: z.string(),
  to: z.string(),
  type: z.enum(["mint", "burn", "transfer", "swap", "liquidity", "stake", "unstake"]),
  amount: z.string(),
  timestamp: z.number(),
  chainId: z.number(),
  status: z.enum(["pending", "confirmed", "failed"]),
});

export const farmingPositionSchema = z.object({
  id: z.string(),
  owner: z.string(),
  stakedAmount: z.string(),
  rewardDebt: z.string(),
  harvestedRewards: z.string(),
  depositTime: z.number(),
  apy: z.string(),
});

export const crossChainBridgeSchema = z.object({
  id: z.string(),
  sourceChain: z.number(),
  destChain: z.number(),
  amount: z.string(),
  status: z.enum(["pending", "relaying", "completed", "failed"]),
  timestamp: z.number(),
  txHash: z.string(),
});

// Database models for persistence
export const walletConnections = pgTable("wallet_connections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  address: varchar("address").notNull().unique(),
  chainId: integer("chain_id").notNull(),
  connectedAt: timestamp("connected_at").defaultNow(),
  lastActivity: timestamp("last_activity").defaultNow(),
});

export const userPreferences = pgTable("user_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletAddress: varchar("wallet_address").notNull().unique(),
  theme: varchar("theme").default("dark"),
  notifications: boolean("notifications").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const savedPositions = pgTable("saved_positions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletAddress: varchar("wallet_address").notNull(),
  positionData: text("position_data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Zod schemas for database operations
export const insertWalletConnectionSchema = createInsertSchema(walletConnections).omit({
  id: true,
  connectedAt: true,
});

export const insertUserPreferenceSchema = createInsertSchema(userPreferences).omit({
  id: true,
  updatedAt: true,
});

export const insertSavedPositionSchema = createInsertSchema(savedPositions).omit({
  id: true,
  createdAt: true,
});

// Type exports
export type MeatToken = z.infer<typeof meatTokenSchema>;
export type NFT = z.infer<typeof nftSchema>;
export type LiquidityPool = z.infer<typeof liquidityPoolSchema>;
export type Transaction = z.infer<typeof transactionSchema>;
export type FarmingPosition = z.infer<typeof farmingPositionSchema>;
export type CrossChainBridge = z.infer<typeof crossChainBridgeSchema>;
export type WalletConnection = typeof walletConnections.$inferSelect;
export type InsertWalletConnection = z.infer<typeof insertWalletConnectionSchema>;
export type UserPreference = typeof userPreferences.$inferSelect;
export type InsertUserPreference = z.infer<typeof insertUserPreferenceSchema>;
export type SavedPosition = typeof savedPositions.$inferSelect;
export type InsertSavedPosition = z.infer<typeof insertSavedPositionSchema>;
