// Add images to components. `path` is "<folder>/<file>" relative to assets/.
// Vite turns the template literal into an import.meta.glob, one `*` per
// placeholder, and a `*` never crosses a "/" — so the folder and file are
// separate placeholders to make the glob `/assets/*/*`.
export const getImageUrl = (path) => {
    const slash = path.indexOf("/")
    const folder = path.slice(0, slash)
    const file = path.slice(slash + 1)
    return new URL(`/assets/${folder}/${file}`, import.meta.url).href
}
