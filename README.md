# Departamento de Física

React 19 + Vite. Encabezado institucional bilingüe y fondo de partículas en Canvas.

## Desarrollo
```bash
npm install
npm run dev
```

## Publicar en GitHub Pages
1. Crea el repositorio y sube el código (`git init`, `git remote add origin ...`, `git push`).
2. Ejecuta:
   ```bash
   npm run deploy
   ```
   Esto compila y publica `dist/` en la rama `gh-pages`.
3. En GitHub: Settings → Pages → Source: rama `gh-pages`, carpeta `/ (root)`.

`vite.config.js` usa `base: './'`, así que funciona sin importar el nombre del repo.

## Personalización
- Reemplaza `public/escudo.svg` por el escudo oficial (mismo nombre, o actualiza `Header.jsx`).
- Color del encabezado: variable `--header-bg` en `src/index.css`.
- Densidad y velocidad de partículas: objeto `CONFIG` en `ParticleBackground.jsx`.

## Páginas
Cada sección vive en `src/pages/`. Para agregar una nueva:
1. Crea `src/pages/MiPagina.jsx` (copia cualquiera de las existentes).
2. Regístrala en `src/App.jsx` con `<Route path="mi-pagina" ... />`.
3. Añádela a `src/data/navigation.js` para que aparezca en el menú y en el inicio.

Se usa `HashRouter`, por eso las URLs son del tipo `/#/profesores`.

## Imágenes por módulo
```
src/assets/images/
├── home/              → página de inicio
├── sobre-nosotros/
├── plan-de-estudios/
├── profesores/
├── investigacion/
├── semilleros/
├── egresados/
└── shared/            → imágenes usadas en varias páginas
```
Copia el archivo en la carpeta del módulo y úsalo con el helper:
```jsx
import { img, imgsOf } from '../utils/images.js'

<img src={img('profesores/ana-perez.jpg')} alt="..." />
imgsOf('semilleros').map(({ name, url }) => <img key={name} src={url} alt="" />)
```
`public/` queda solo para archivos de URL fija (favicon, escudo).

## Temarios de las asignaturas
Cada asignatura tiene su temario en `src/data/syllabi/<id-del-curso>.js` (por ejemplo `MAT-102.js`).
1. Copia `src/data/syllabi/_plantilla.js` con el id exacto del curso (el de `src/data/plan.js`).
2. Llena los campos con el microcurrículo (SIMCA). Las secciones vacías no se muestran.
3. Guarda: el panel de "Temas" lo detecta solo. Sin archivo, el panel muestra "temario no disponible".
Contenido opcional en inglés: añade la clave `en` con la misma estructura que `es`.

## Electivas por perfil de profundización
Los datos están en `src/data/electivas.js` (fuente: `Electivas.xlsx`). Cada perfil lista sus electivas con cupo (I–IV) y requisitos:
```js
[4, 'datos', 'Ciencia de datos', [
  [2, 'Introducción al aprendizaje profundo', ['#1']],   // '#1' = la electiva I del mismo perfil
  [1, 'Fundamentos…', ['FIS-321']],                       // id de un curso del plan
  [1, 'Otra', []],                                        // [] = ninguno · null = por definir
]],
```
Cada electiva tiene el id `ELE-<clave>-<cupo>` (p. ej. `ELE-datos-2`). Para darle temario, crea `src/data/syllabi/ELE-datos-2.js` con la plantilla.
Al hacer clic en Electiva I–IV de la malla, el panel lista las opciones de ese cupo en todos los perfiles.

## Modos de clic en la malla
Junto a "Sin flechas / Mostrar todas" hay dos botones "Al hacer clic":
- **Cadena completa** (por defecto): al seleccionar un curso se resaltan los que necesita (azul) y todos los que abre (verde), con sus flechas.
- **Por semestre**: se muestra solo lo que el curso abre, semestre a semestre. Los botones `‹ Semestre N ›` eligen el semestre; el resaltado fuerte es el semestre activo y los anteriores quedan con borde punteado.
