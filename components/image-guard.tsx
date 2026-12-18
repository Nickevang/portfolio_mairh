'use client'

import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

// Blocks right-click, drag and iOS long-press save on images; skipped in the Studio.
export function ImageGuard() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname.startsWith('/studio')) return
    const block = (e: Event) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault()
    }
    document.addEventListener('contextmenu', block)
    document.addEventListener('dragstart', block)
    document.body.classList.add('protect-img')
    return () => {
      document.removeEventListener('contextmenu', block)
      document.removeEventListener('dragstart', block)
      document.body.classList.remove('protect-img')
    }
  }, [pathname])

  return null
}
