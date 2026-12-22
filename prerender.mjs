import { readFile, writeFile } from 'node:fs/promises'
import { html } from './node_modules/.prerender/render.js'

const file = 'dist/index.html'
const template = await readFile(file, 'utf8')
const placeholder = '<div id="root"></div>'
if (!template.includes(placeholder) || !html.includes('<h1')) {
  throw new Error('Missing app mount or page content')
}
await writeFile(file, template.replace(placeholder, () => `<div id="root">${html}</div>`))
