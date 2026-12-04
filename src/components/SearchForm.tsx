import { useState } from 'react';
import { z } from 'zod';
export type CurrencyFilter = 'todas' | 'bitcoin' | 'ethereum' | 'solana';
export type Criteria = { search: string; coin: CurrencyFilter };
const schema=z.object({search:z.string().trim().min(2,'Escribe al menos 2 caracteres (sin contar espacios).'),coin:z.enum(['todas','bitcoin','ethereum','solana'],{errorMap:()=>({message:'Selecciona una opción válida.'})})});
type Props={onSearch:(criteria:Criteria)=>void;loading:boolean};
export function SearchForm({onSearch,loading}:Props){
 const [search,setSearch]=useState('cripto'); const [coin,setCoin]=useState<CurrencyFilter>('todas');
 const [errors,setErrors]=useState<{search?:string;coin?:string}>({});
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const parsed=schema.safeParse({search,coin});if(!parsed.success){const fields=parsed.error.flatten().fieldErrors;setErrors({search:fields.search?.[0],coin:fields.coin?.[0]});return;}setErrors({});onSearch(parsed.data);}
 return <form onSubmit={submit} noValidate><div className="form-grid"><div><label htmlFor="search">Buscar criptomoneda</label><input id="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ej.: bitcoin o BTC" aria-invalid={!!errors.search} aria-describedby={errors.search?'search-error':undefined}/>{errors.search&&<p id="search-error" className="field-error">{errors.search}</p>}</div><div><label htmlFor="coin">Criptomoneda</label><select id="coin" value={coin} onChange={e=>setCoin(e.target.value as CurrencyFilter)} aria-invalid={!!errors.coin} aria-describedby={errors.coin?'coin-error':undefined}><option value="todas">Todas</option><option value="bitcoin">Bitcoin</option><option value="ethereum">Ethereum</option><option value="solana">Solana</option></select>{errors.coin&&<p id="coin-error" className="field-error">{errors.coin}</p>}</div></div><p className="hint">Ingresa al menos dos caracteres; puedes buscar por nombre o símbolo.</p><button disabled={loading} type="submit">{loading?'Consultando precios…':'Consultar precios ↗'}</button></form>;
}
