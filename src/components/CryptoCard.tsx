import { FavoriteButton } from './FavoriteButton';
import { Link } from 'react-router-dom';
import type { Crypto } from '../types/crypto';
import { formatCurrency } from '../utils/formatCurrency';
type Props={crypto:Crypto};
export function CryptoCard({crypto}:Props){return <article className="card"><div className="coin-heading"><span className="coin-symbol" aria-hidden="true">{crypto.symbol}</span><div><strong className="coin-name">{crypto.name}</strong><div className="coin-ticker">{crypto.ticker}</div></div></div><p className="price-label">PRECIO ACTUAL</p><div className="price">{formatCurrency(crypto.usd)}</div><p className="currency">Dólares estadounidenses · USD</p><div className="card-actions"><Link to={`/criptomonedas/${crypto.id}`}>Ver detalle</Link><FavoriteButton id={crypto.id}/></div></article>}
