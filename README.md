# Pulso Abierto — Actividad 2

Aplicación React + TypeScript + Vite. Conserva la API de CoinGecko de la Actividad 1 y agrega componentes, búsqueda, favoritos, formulario controlado con Zod y rutas con React Router.

## Requisitos
Node.js 20.19+ o 22.12+ y npm.

## Instalación y ejecución
```bash
npm install
npm run dev
```
Abre la URL que indique Vite (habitualmente http://localhost:5173/).

## Comprobaciones
```bash
npm run lint
npm run build
```

## Uso
En el formulario escribe al menos dos caracteres del nombre o símbolo de una moneda (por ejemplo `bi`, `eth` o `sol`), elige Todas o una criptomoneda y presiona Consultar precios. La consulta siempre recupera las tres cotizaciones; el filtro determina cuáles se muestran. Puedes marcar favoritos y abrir el detalle mediante enlaces. Las rutas directas `/criptomonedas/bitcoin`, `/criptomonedas/ethereum` y `/criptomonedas/solana` funcionan al recargar mientras Vite atienda la SPA. Una ruta desconocida muestra 404.

## Evidencias de estados (solo desarrollo)
Agrega a la URL `?demo=resultado`, `?demo=vacio`, `?demo=error` o `?demo=carga` para comprobar los estados sin depender de la red. Estos parámetros son exclusivamente para verificación; sin ellos se consulta CoinGecko en vivo. Para probar los estados, usa `bi` con selector Todas.

## Estructura
- `src/pages/`: inicio, detalle, 404.
- `src/components/`: formulario, estado, listado y tarjeta.
- `src/services/cryptoService.ts`: fetch, HTTP, JSON, tipos y validación de datos.
- `src/data/coins.ts`: catálogo admitido.
- `src/types/crypto.ts`: tipos compartidos.

## Accesibilidad
HTML semántico, etiquetas asociadas, mensajes de error junto al campo, estado anunciado con `role=status/alert`, foco visible, enlaces para navegación y botones para acciones, diseño adaptable.

## Limitaciones
CoinGecko puede aplicar límites de solicitudes o fallar por conexión; el estado de error permite reintentar. Los favoritos son temporales (no persisten tras recargar). No se necesita clave de API para la ruta pública usada, aunque puede estar sujeta a restricciones del proveedor.


## Continuidad real con el Módulo 1
Se conservaron los estilos base de `src/style.css`, la identidad visual y la URL de CoinGecko. El archivo `referencia_modulo1/main_original.ts.txt` documenta el código imperativo anterior y `referencia_modulo1/style_original.css.txt` conserva el CSS de origen. La nueva implementación usa componentes y estado React. El término inicial «cripto» permite consultar las tres monedas; también se puede buscar por nombre o ticker.

## Módulo 3
Instalar: `npm install`. Ejecutar: `npm run dev`. Pruebas: `npm test`. Calidad: `npm run lint` y `npm run build`.
Favoritos compartidos entre listado y detalle mediante Zustand; solo sus identificadores se persisten bajo `pulso-abierto-favoritos`.
Para evidencias: marcar Bitcoin, abrir detalle, recargar, desmarcar y recargar. En DevTools > Application > Local Storage revisar la clave. Para diagnóstico, usar Network > Offline, consultar, volver a No throttling y pulsar Volver a intentar. Las pruebas automatizadas simulan fetch; no consultan CoinGecko.
