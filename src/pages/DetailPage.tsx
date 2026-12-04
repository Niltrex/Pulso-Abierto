import { FavoriteButton } from '../components/FavoriteButton';
import { Link,useParams } from 'react-router-dom';
import { useEffect,useState } from 'react';
import { findCoin } from '../data/coins';
import { fetchPrices } from '../services/cryptoService';
import type { Crypto,OperationState } from '../types/crypto';
import { StatusMessage } from '../components/StatusMessage';
const format=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:6});
export function DetailPage(){const {id}=useParams();return <DetailContent key={id} id={id}/>;}
function DetailContent({id}:{id:string|undefined}){const coin=findCoin(id);const [data,setData]=useState<Crypto|null>(null);const [state,setState]=useState<OperationState>('loading');const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);
 useEffect(()=>{if(!coin)return;let active=true;const controller=new AbortController();async function load(){try{const values=await fetchPrices(controller.signal);if(!active)return;const found=values.find(v=>v.id===id);setData(found??null);setState(found?'success':'empty');}catch(e){if(!active)return;setState('error');setError(e instanceof Error?e.message:'Error desconocido');}}void load();return()=>{active=false;controller.abort()};},[coin,id,attempt]);
 if(!coin)return <main id="contenido" className="container detail"><h1>Criptomoneda no encontrada</h1><p>El identificador solicitado no corresponde a Bitcoin, Ethereum ni Solana.</p><Link to="/">Volver a la consulta</Link></main>;
 return <main id="contenido" className="container detail"><p className="eyebrow">DETALLE / {coin.ticker}</p><h1>{coin.symbol} {coin.name}</h1><p className="intro">{coin.description}</p>{state==='success'&&data?<div className="panel"><p className="price-label">PRECIO ACTUAL EN USD</p><p className="price">{format.format(data.usd)}</p><p className="currency">Fuente: CoinGecko</p></div>:<StatusMessage state={state} message={state==='error'?`No se pudo cargar el detalle: ${error}`:undefined} onRetry={()=>{setState('loading');setAttempt(n=>n+1)}}/>}<p><FavoriteButton id={coin.id}/></p><p><Link to="/">← Volver al listado</Link></p></main>;
}
