# REFRIMAX · Cotizador V6 (versión original)

Panel administrativo con **Cotizaciones** (hoja carta lista para PDF) e **Inventario** (almacén y 3 camionetas). Funciona abriendo `index.html` en Chrome o Edge; no necesita servidor.

## Datos privados
- `branches.js` trae **sucursales de ejemplo**. El archivo real (razones sociales, RFC, teléfonos de supervisores) va en `privado/branches.js`, que **no se sube** (`.gitignore`).
- Para usar las sucursales reales en tu computadora: copia `privado/branches.js` encima de `branches.js` y no lo publiques.
- Mantén este repositorio **privado**.

## Archivos
| Archivo | Qué hace |
|---|---|
| `index.html`, `style.css` | Pantallas y estilos |
| `app.js`, `navigation.js` | Cotizador, vista previa carta e impresión a PDF |
| `data.js` | Catálogo de refacciones y precios |
| `branches.js`, `branches-app.js` | Sucursales y ficha de sucursal |
| `inventory.js`, `inventory-data.js` | Almacén y camionetas |

Ver `LEEME.txt` para la configuración de impresión (carta, 100 %, sin márgenes, con gráficos de fondo).
