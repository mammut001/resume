import rawTokenUsage from "./token-usage.json";
import type { TokenUsageData } from "./token-usage";

// Kept out of token-usage.ts so client components can import the types and helpers
// without pulling the 226 KB summary into the initial bundle.
export const tokenUsage = rawTokenUsage as unknown as TokenUsageData;

export const hasTokenUsage: boolean =
  Boolean(tokenUsage) &&
  Array.isArray(tokenUsage.months) &&
  tokenUsage.months.length > 0;
