export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';
export type Crypto = { id: CryptoId; name: string; ticker: string; symbol: string; usd: number };
export type OperationState = 'initial' | 'loading' | 'success' | 'empty' | 'error';
