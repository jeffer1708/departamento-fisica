// Carga automática de todo lo que haya en src/assets/images/<modulo>/...
// Basta con copiar un archivo en la carpeta del módulo y pedirlo por su ruta relativa.
const files = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,avif,gif,svg}', {
  eager: true,
  import: 'default',
})

const ROOT = '../assets/images/'

const catalog = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.replace(ROOT, ''), url]),
)

/** img('home/intro.jpg') -> URL final de la imagen (con la ruta base de GitHub Pages). */
export function img(name) {
  const url = catalog[name]
  if (!url && import.meta.env.DEV) {
    console.warn(`[img] No existe src/assets/images/${name}`)
  }
  return url
}

/** imgsOf('profesores') -> [{ name: 'ana.jpg', url }, ...]  (útil para galerías y listados). */
export function imgsOf(folder) {
  const prefix = `${folder}/`
  return Object.entries(catalog)
    .filter(([name]) => name.startsWith(prefix))
    .map(([name, url]) => ({ name: name.slice(prefix.length), url }))
}
