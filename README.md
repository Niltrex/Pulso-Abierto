
# Pulso Abierto — Módulo 4

## Descripción del proyecto

Pulso Abierto es una aplicación web que permite consultar los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses (USD), utilizando la API pública de CoinGecko.

El proyecto integra las funcionalidades desarrolladas durante los módulos 1, 2, 3 y 4 de la asignatura Programación Web.

## Aplicación publicada

- Vercel: https://pulso-abierto-one.vercel.app
- GitHub: https://github.com/Niltrex/Pulso-Abierto

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Zustand
- Zod
- Vitest
- React Testing Library
- ESLint
- CSS
- API CoinGecko
- Git y GitHub
- Vercel

## Requisitos

- Node.js 20.19+ o 22.12+
- npm
- Git
- Conexión a Internet para consultar CoinGecko

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Niltrex/Pulso-Abierto.git
cd Pulso-Abierto
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Abrir la dirección local indicada por Vite, habitualmente http://localhost:5173.

## Funcionalidades principales

- Consulta de precios de Bitcoin, Ethereum y Solana.
- Búsqueda por nombre o símbolo.
- Filtrado de criptomonedas.
- Validación de formularios.
- Navegación entre listado y detalle.
- Gestión de favoritos mediante Zustand.
- Persistencia de favoritos mediante localStorage.
- Manejo de estados de carga, éxito, ausencia de datos y error.
- Recuperación de consultas fallidas.
- Diseño adaptable a dispositivos móviles.

## Uso de la aplicación

1. Escribir al menos dos caracteres en el buscador.
2. Seleccionar una criptomoneda o la opción Todas.
3. Presionar Consultar precios.
4. Revisar los resultados obtenidos.
5. Seleccionar Ver detalle para acceder a información adicional.
6. Marcar o desmarcar criptomonedas como favoritas.

El término "cripto" permite consultar las tres criptomonedas disponibles.

## Persistencia de favoritos

Los favoritos se administran mediante Zustand y se almacenan en localStorage utilizando la clave:

`pulso-abierto-favoritos`

La selección se conserva después de recargar la aplicación dentro del mismo navegador y origen.

## Estructura del proyecto

```text
src/
├── components/
├── data/
├── pages/
├── services/
├── store/
├── tests/
├── types/
├── utils/
│   └── formatCurrency.ts
├── App.tsx
├── main.tsx
└── style.css

.gitignore
README.md
package.json
vercel.json
vite.config.ts
vitest.config.ts
```

## Pruebas automatizadas

Ejecutar:

```bash
npm run test
```

Las pruebas automatizadas verifican:

1. Marcado y desmarcado de favoritos.
2. Persistencia y recuperación de favoritos.
3. Ausencia de datos.
4. Manejo de errores y recuperación de consultas.
5. Transformación de respuestas HTTP exitosas.
6. Rechazo de respuestas HTTP fallidas.

Las pruebas simulan fetch y no dependen de consultas reales a CoinGecko.

Resultado final: 6 de 6 pruebas aprobadas.

## Calidad del código

```bash
npm run lint
```

Resultado: ejecución sin errores reportados.

## Refactorización

Durante el módulo 4 se centralizó el formato monetario en:

`src/utils/formatCurrency.ts`

La función formatCurrency utiliza Intl.NumberFormat para presentar los precios en USD.

Esta utilidad se comparte entre CryptoCard.tsx y DetailPage.tsx, reduciendo la duplicación de código y facilitando su mantenimiento.

## Compilación de producción

```bash
npm run build
```

La compilación genera los archivos productivos en la carpeta dist/.

## Comprobación del build

```bash
npm run preview
```

Abrir la dirección indicada por Vite, habitualmente http://localhost:4173.

## Despliegue en Vercel

Configuración utilizada:

- Framework: Vite
- Install Command: npm install
- Build Command: npm run build
- Output Directory: dist
- Rama: main

## Configuración de rutas

Para evitar errores HTTP 404 al acceder directamente o recargar rutas dinámicas, se incorporó el archivo vercel.json:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Esta configuración permite que React Router gestione las rutas de la aplicación en producción.

## Accesibilidad

La aplicación utiliza HTML semántico, etiquetas asociadas a los campos, mensajes de error, indicadores de foco visible, enlaces de navegación y botones para las acciones del usuario.

## Limitaciones

- CoinGecko puede aplicar límites de solicitudes.
- Las consultas requieren conexión a Internet.
- Los precios pueden variar entre consultas.
- Los favoritos se almacenan localmente en el navegador.
- La ruta pública utilizada no requiere una clave de API en la configuración actual.

## Verificación final

Fecha: 3 de diciembre de 2026.

| Comprobación | Resultado |
|---|---|
| Consulta de criptomonedas | Correcto |
| Navegación entre páginas | Correcto |
| Persistencia de favoritos en entorno local | Correcto |
| Validación de formularios | Correcto |
| Diseño responsivo | Correcto |
| Pruebas automatizadas | 6/6 aprobadas |
| ESLint | Sin errores reportados |
| Build de producción | Exitoso |
| Preview local | Correcto |
| Publicación en GitHub | Exitosa |
| Despliegue en Vercel | Exitoso |
| Corrección de error 404 | Exitosa |
| Recarga de ruta de Bitcoin en producción | Correcto |

## Autor

Martín Pizarro Vargas

Instituto Profesional Providencia

Asignatura: Programación Web

Actividad 4 — 2026
