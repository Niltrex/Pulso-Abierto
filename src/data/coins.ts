import type { CryptoId } from '../types/crypto';
export const coins: ReadonlyArray<{id:CryptoId;name:string;ticker:string;symbol:string;description:string}> = [
{id:'bitcoin',name:'Bitcoin',ticker:'BTC',symbol:'₿',description:'Criptomoneda descentralizada creada como sistema de efectivo electrónico entre pares.'},
{id:'ethereum',name:'Ethereum',ticker:'ETH',symbol:'Ξ',description:'Red blockchain que permite ejecutar contratos inteligentes y aplicaciones descentralizadas.'},
{id:'solana',name:'Solana',ticker:'SOL',symbol:'◎',description:'Red blockchain orientada al procesamiento de transacciones y aplicaciones descentralizadas.'}
];
export function findCoin(id:string|undefined){return coins.find(c=>c.id===id)}
