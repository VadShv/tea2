import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(__dirname, 'public')
const DEST = path.resolve(__dirname, 'dist')

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    if (entry.isDirectory()) copyDir(s, d)
    else fs.copyFileSync(s, d)
  }
}

if (fs.existsSync(DEST)) fs.rmSync(DEST, { recursive: true })
copyDir(SRC, DEST)
const count = fs.readdirSync(DEST).length
console.log(`\n  Build complete → dist/ (${count} top-level entries)\n`)
