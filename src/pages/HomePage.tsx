import { useFavorites } from '../store/favorites';
import { useRef,useState } from 'react';
import { SearchForm, type Criteria } from '../components/SearchForm';
import { StatusMessage } from '../components/StatusMessage';
import { CryptoList } from '../components/CryptoList';
import { fetchPrices } from '../services/cryptoService';
import type { Crypto, OperationState } from '../types/crypto';
export function HomePage(){
 const [items,setItems]=useState<Crypto[]>([]);const [criteria,setCriteria]=useState<Criteria|null>(null);
 const [state,setState]=useState<OperationState>('initial');const [message,setMessage]=useState('');
 const favoriteCount=useFavorites(s=>s.favorites.length);const requestId=useRef(0);
 async function query(next:Criteria){if(state==='loading')return;const id=++requestId.current;setCriteria(next);setState('loading');setMessage('');setItems([]);
 try{const prices=await fetchPrices();if(id!==requestId.current)return;setItems(prices);setState(prices.length?'success':'empty');}
 catch(e){if(id!==requestId.current)return;setState('error');setMessage(`No fue posible consultar los precios. ${e instanceof Error?e.message:'Error desconocido.'} Puedes volver a intentar.`);}}
 const visible=items.filter(c=>!criteria||((criteria.search.toLowerCase()==='cripto'||c.name.toLowerCase().includes(criteria.search.toLowerCase())||c.ticker.toLowerCase().includes(criteria.search.toLowerCase()))&&(criteria.coin==='todas'||criteria.coin===c.id)));
 const displayState=state==='success'&&visible.length===0?'empty':state;

 return <><section className="hero container"><p className="eyebrow">DATOS PÚBLICOS · CONSULTA EN TIEMPO REAL</p><h1>El mercado cripto,<br/><span>en un solo lugar.</span></h1><p className="intro">Consulta los precios actuales de Bitcoin, Ethereum y Solana, expresados en dólares estadounidenses (USD).</p></section><main id="contenido" className="container"><section className="panel" aria-labelledby="consulta"><div className="panel-top"><div><p className="eyebrow">01 / CONSULTA</p><h2 id="consulta">Precios de criptomonedas</h2></div><span className="source-pill">Fuente: CoinGecko</span></div><SearchForm onSearch={query} loading={state==='loading'}/><StatusMessage state={displayState} message={displayState==='empty'&&items.length>0?'Sin resultados: no hay coincidencias con el filtro.':message} onRetry={()=>query(criteria??{search:'bitcoin',coin:'todas'})}/></section><section className="results" aria-labelledby="resultados"><div className="section-heading"><div><p className="eyebrow">02 / RESULTADOS</p><h2 id="resultados">Cotizaciones en USD</h2></div><span className="update-label">{state==='success'?`${visible.length} resultado(s) · ${favoriteCount} favorito(s)`:''}</span></div>{displayState==='success'?<CryptoList items={visible}/>:<div className="placeholder">{displayState==='loading'?'Consultando la fuente de datos…':displayState==='initial'?'Los precios aparecerán aquí después de consultar.':displayState==='error'?'La consulta no pudo completarse.':'No hay precios que mostrar.'}</div>}</section></main></>;
}
