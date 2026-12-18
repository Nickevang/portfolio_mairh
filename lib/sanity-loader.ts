'use client'

// Sanity's CDN resizes and serves WebP/AVIF from cache, so Vercel never encodes images.
export default function sanityLoader({src, width, quality}: {src: string; width: number; quality?: number}) {
  if (!src.startsWith('https://cdn.sanity.io/')) return src
  const url = new URL(src)
  const w = Number(url.searchParams.get('w'))
  const h = Number(url.searchParams.get('h'))
  if (w && h) url.searchParams.set('h', String(Math.round((h * width) / w)))
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 80))
  url.searchParams.set('auto', 'format')
  return url.toString()
}
