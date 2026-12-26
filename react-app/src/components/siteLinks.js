// During development the HTML site runs in Live Server at the repository root.
const site =
  import.meta.env.VITE_SITE_URL ||
  (import.meta.env.DEV ? 'http://127.0.0.1:5500/' : '../../')
const base = new URL(
  site.endsWith('/') ? site : site + '/',
  window.location.href,
)
export const home = new URL('index.html', base).href
export const page = (name) => new URL('pages/' + name, base).href
