import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const SITE_URL = 'https://nwaduhuozoemenam.com'
const PRIVACY_TITLE = 'Cookie & Privacy | Ozoemenam Nwaduhu'
const TERMS_TITLE = 'Terms & Conditions | Ozoemenam Nwaduhu'
const NOT_FOUND_TITLE = 'Page not found | Ozoemenam Nwaduhu'

function replaceHead(html: string, title: string, canonical: string | null, robots: string | null) {
  let next = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  next = next.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  )

  if (canonical) {
    next = next.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    next = next.replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
  } else {
    next = next.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
    next = next.replace(/\s*<meta property="og:url" content="[^"]*" \/>/, '')
  }

  if (robots) {
    next = next.replace('</head>', `    <meta name="robots" content="${robots}" />\n  </head>`)
  }

  return next
}

function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      const indexHtml = readFileSync(resolve(dist, 'index.html'), 'utf8')

      mkdirSync(resolve(dist, 'privacy'), { recursive: true })
      mkdirSync(resolve(dist, 'terms'), { recursive: true })

      writeFileSync(
        resolve(dist, 'privacy/index.html'),
        replaceHead(indexHtml, PRIVACY_TITLE, `${SITE_URL}/privacy`, null),
      )
      writeFileSync(
        resolve(dist, 'terms/index.html'),
        replaceHead(indexHtml, TERMS_TITLE, `${SITE_URL}/terms`, null),
      )
      writeFileSync(
        resolve(dist, '404.html'),
        replaceHead(indexHtml, NOT_FOUND_TITLE, null, 'noindex'),
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPages()],
})
