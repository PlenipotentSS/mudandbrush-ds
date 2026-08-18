/**
 * Copies assets/ into dist/assets/ so the brand files are published with the
 * package. Consumers reach them through the "./assets/*" export.
 */
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const from = join(root, 'assets')
const to = join(root, 'dist', 'assets')

if (!existsSync(from)) {
  console.error('assets/ is missing — run `python3 scripts/build-brand-assets.py`')
  process.exit(1)
}

mkdirSync(to, { recursive: true })
cpSync(from, to, { recursive: true })
const files = readdirSync(to).filter((f) => !f.startsWith('.'))
console.log(`ASSETS ${files.length} files -> dist/assets/`)
