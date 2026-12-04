import type { Crypto } from '../types/crypto';
import { CryptoCard } from './CryptoCard';
type Props={items:Crypto[]};
export function CryptoList({items}:Props){return <div className="cards">{items.map(crypto=><CryptoCard key={crypto.id} crypto={crypto}/>)}</div>}
