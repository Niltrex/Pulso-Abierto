import { useFavorites } from '../store/favorites';
import type { CryptoId } from '../types/crypto';
export function FavoriteButton({id}: {id: CryptoId}) {
 const favorite = useFavorites(s => s.favorites.includes(id));
 const toggle = useFavorites(s => s.toggle);
 return <button className="secondary" type="button" aria-pressed={favorite} onClick={() => toggle(id)}>{favorite ? '★ Quitar favorito' : '☆ Favorito'}</button>;
}
