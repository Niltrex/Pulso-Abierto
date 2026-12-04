import type { OperationState } from '../types/crypto';
type Props = { state: OperationState; message?: string; onRetry: () => void };
export function StatusMessage({state,message,onRetry}:Props){
 const defaults:Record<OperationState,string>={initial:'Estado inicial: completa el formulario y consulta los precios.',loading:'Cargando: consultando precios. Espera un momento...',success:'Consulta completada correctamente.',empty:'Sin resultados: no se encontraron precios para los criterios seleccionados.',error:'No fue posible consultar los precios.'};
 return <div className="status" data-state={state} role={state==='error'?'alert':'status'} aria-live="polite"><span>{message||defaults[state]}</span>{state==='error'&&<button className="secondary" type="button" onClick={onRetry}>Volver a intentar</button>}</div>;
}
