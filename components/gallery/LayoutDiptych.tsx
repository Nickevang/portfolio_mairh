'use client'

import Image from 'next/image'
import type {RenderedSection} from './types'
import {Lightbox} from './Lightbox'
import {useLightbox} from './useLightbox'

export function LayoutDiptych({section}: {section: RenderedSection}) {
  const {images} = section
  const {index, setIndex, close, prev, next} = useLightbox(images.length)

  if (!images.length) return null

  // Build pairs: [[0,1], [2,3], ...]
  const pairs = Array.from({length: Math.ceil(images.length / 2)}, (_, p) => [
    images[p * 2],
    images[p * 2 + 1] ?? null,
  ] as const)

  const lightboxItems = images.map(img => ({
    key: img._key,
    fullSrc: img.fullSrc,
    width: img.width,
    height: img.height,
    alt: img.alt,
  }))

  return (
    <>
      <div className="flex flex-col gap-3">
        {pairs.map(([a, b], pairIdx) => (
          <div key={a._key} className="flex flex-col gap-3 sm:flex-row">
            {[a, b].map((img, side) =>
              img ? (
                // flex-grow = aspect ratio gives both photos the same height, uncropped
                <button
                  key={img._key}
                  onClick={() => setIndex(pairIdx * 2 + side)}
                  className={`relative w-full min-w-0 overflow-hidden rounded-xl cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 group ${b ? 'sm:[flex:var(--grow)_1_0%]' : 'sm:mx-auto sm:w-1/2'}`}
                  style={{'--grow': img.width / img.height, aspectRatio: `${img.width} / ${img.height}`} as React.CSSProperties}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    placeholder={img.lqip ? 'blur' : 'empty'}
                    blurDataURL={img.lqip}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    priority={pairIdx === 0}
                  />
                </button>
              ) : null,
            )}
          </div>
        ))}
      </div>
      {index !== null && (
        <Lightbox items={lightboxItems} index={index} onClose={close} onPrev={prev} onNext={next} />
      )}
    </>
  )
}
