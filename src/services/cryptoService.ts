import { coins } from '../data/coins';
import type { Crypto, CryptoId } from '../types/crypto';
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
function record(v: unknown): v is Record<string, unknown> { return typeof v === 'object' && v !== null && !Array.isArray(v); }
export async function fetchPrices(signal?: AbortSignal): Promise<Crypto[]> {
  const demo = new URLSearchParams(window.location.search).get('demo');
  if (demo === 'error') throw new Error('Error simulado para verificar el reintento.');
  if (demo === 'vacio') return [];
  if (demo === 'carga') await new Promise<void>(r => setTimeout(r, 3500));
  let json: unknown;
  if (demo === 'resultado' || demo === 'carga') json = { bitcoin: {usd: 68452.75}, ethereum: {usd: 3521.4}, solana: {usd: 172.83} };
  else {
    const response = await fetch(API_URL, { headers: {Accept:'application/json'}, signal });
    if (!response.ok) throw new Error(`El servidor respondió con HTTP ${response.status}.`);
    json = await response.json();
  }
  if (!record(json)) throw new Error('La API devolvió un formato incorrecto.');
  return coins.flatMap(coin => {
    const entry = json[coin.id as CryptoId];
    if (entry === undefined || entry === null) return [];
    if (!record(entry) || typeof entry.usd !== 'number' || !Number.isFinite(entry.usd) || entry.usd < 0) throw new Error(`Precio inválido para ${coin.name}.`);
    return [{id:coin.id,name:coin.name,ticker:coin.ticker,symbol:coin.symbol,usd:entry.usd}];
  });
}
