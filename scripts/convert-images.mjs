/**
 * Image Optimization Script
 * Converts all JPG/PNG in /public to WebP with targeted compression
 *
 * Hero images (/1.jpg, /2.jpg, /3.jpg, /4.jpg):
 *   → max 1200px width, quality 82, target < 300KB
 *
 * Project images (/projects/*.png):
 *   → max 800px width, quality 78, target < 150KB
 */

import sharp from 'sharp'
import { readdir, stat } from 'fs/promises'
import { join, extname, basename } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = join(__dirname, '..', 'public')

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

async function convertImage({ input, output, maxWidth, quality }) {
  const statBefore = await stat(input)
  
  await sharp(input)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(output)

  const statAfter = await stat(output)
  const saved = ((1 - statAfter.size / statBefore.size) * 100).toFixed(1)
  
  console.log(
    `  ✅ ${basename(input).padEnd(28)} ${formatBytes(statBefore.size).padStart(10)} → ${formatBytes(statAfter.size).padStart(8)}  (-${saved}%)`
  )
}

async function run() {
  console.log('\n🔧 Portfolio Image Optimizer\n')
  console.log('  File'.padEnd(30) + 'Before'.padStart(10) + '  After'.padStart(10) + '  Saved')
  console.log('  ' + '─'.repeat(58))

  // ── Hero & About images: /1.jpg → /4.jpg ──
  const rootImages = (await readdir(PUBLIC_DIR))
    .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
    .map(f => ({
      input: join(PUBLIC_DIR, f),
      output: join(PUBLIC_DIR, f.replace(/\.(jpg|jpeg|png)$/i, '.webp')),
      maxWidth: 1200,
      quality: 82,
    }))

  // ── Project thumbnails: /projects/*.png ──
  const projectsDir = join(PUBLIC_DIR, 'projects')
  const projectImages = (await readdir(projectsDir))
    .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
    .map(f => ({
      input: join(projectsDir, f),
      output: join(projectsDir, f.replace(/\.(jpg|jpeg|png)$/i, '.webp')),
      maxWidth: 800,
      quality: 78,
    }))

  const allImages = [...rootImages, ...projectImages]

  for (const img of allImages) {
    try {
      await convertImage(img)
    } catch (err) {
      console.error(`  ❌ ${basename(img.input)}: ${err.message}`)
    }
  }

  console.log('\n  ✨ Done! Update your <img src> references from .jpg/.png → .webp\n')
}

run()
