import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import { HomePage } from '../pages/HomePage';
import { FavoriteButton } from '../components/FavoriteButton';
import { fetchPrices } from '../services/cryptoService';
import { useFavorites } from '../store/favorites';
const response = (data: unknown) => ({ok:true,json:async()=>data});
const mount = () => render(<MemoryRouter><HomePage/></MemoryRouter>);
describe('Pulso Abierto',()=>{
 it('marca y desmarca favoritos en dos consumidores',async()=>{const user=userEvent.setup();render(<><FavoriteButton id="bitcoin"/><FavoriteButton id="bitcoin"/></>);await user.click(screen.getAllByRole('button',{name:'☆ Favorito'})[0]);expect(screen.getAllByRole('button',{name:'★ Quitar favorito'})).toHaveLength(2);await user.click(screen.getAllByRole('button',{name:'★ Quitar favorito'})[1]);expect(screen.getAllByRole('button',{name:'☆ Favorito'})).toHaveLength(2);});
 it('persiste y recupera la selección',async()=>{useFavorites.getState().toggle('bitcoin');const saved=localStorage.getItem('pulso-abierto-favoritos');expect(JSON.parse(saved!).state).toEqual({favorites:['bitcoin']});useFavorites.setState({favorites:[]});localStorage.setItem('pulso-abierto-favoritos',saved!);await useFavorites.persist.rehydrate();expect(useFavorites.getState().favorites).toEqual(['bitcoin']);useFavorites.getState().toggle('bitcoin');expect(JSON.parse(localStorage.getItem('pulso-abierto-favoritos')!).state).toEqual({favorites:[]});});
 it('muestra ausencia de datos',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(response({})));mount();await userEvent.click(screen.getByRole('button',{name:/Consultar precios/}));expect(await screen.findByText(/Sin resultados/)).toBeVisible();});
 it('muestra error y permite recuperar la consulta',async()=>{vi.stubGlobal('fetch',vi.fn().mockRejectedValueOnce(new Error('Sin conexión')).mockResolvedValueOnce(response({bitcoin:{usd:123}})));mount();const user=userEvent.setup();await user.click(screen.getByRole('button',{name:/Consultar precios/}));expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible');await user.click(screen.getByRole('button',{name:'Volver a intentar'}));expect(await screen.findByText('$123.00')).toBeVisible();});
 it('transforma respuesta HTTP exitosa',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(response({bitcoin:{usd:123}})));expect(await fetchPrices()).toEqual([{id:'bitcoin',name:'Bitcoin',ticker:'BTC',symbol:'₿',usd:123}]);});
 it('rechaza respuesta HTTP fallida',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false,status:503}));await expect(fetchPrices()).rejects.toThrow('HTTP 503');});
});
