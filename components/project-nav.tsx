import Link from 'next/link'
import {ChevronLeft, ChevronRight} from 'lucide-react'

type Item = {title: string; slug: string}

// Side zones fill the margins beside the 56rem article column, so they never cover the gallery.
const SIDE =
  'group fixed top-14 bottom-0 z-40 hidden w-[calc((100vw-56rem)/2)] items-center lg:flex'

function Label({label, title}: {label: string; title: string}) {
  return (
    <span className="hidden min-w-0 opacity-0 transition-opacity group-hover:opacity-100 xl:block">
      <span className="block text-xs uppercase tracking-widest text-white/30">{label}</span>
      <span className="mt-1 block text-lg font-light leading-snug text-white/80">{title}</span>
    </span>
  )
}

export function ProjectSideNav({prev, next}: {prev: Item; next: Item}) {
  return (
    <>
      <Link href={`/work/${prev.slug}`} aria-label={`Previous project: ${prev.title}`} className={`${SIDE} left-0 justify-start pl-6`}>
        <span className="flex min-w-0 items-center gap-2 text-white/25 transition-colors group-hover:text-white">
          <ChevronLeft className="h-7 w-7 shrink-0" />
          <Label label="Previous" title={prev.title} />
        </span>
      </Link>
      <Link href={`/work/${next.slug}`} aria-label={`Next project: ${next.title}`} className={`${SIDE} right-0 justify-end pr-6`}>
        <span className="flex min-w-0 items-center gap-2 text-right text-white/25 transition-colors group-hover:text-white">
          <Label label="Next" title={next.title} />
          <ChevronRight className="h-7 w-7 shrink-0" />
        </span>
      </Link>
    </>
  )
}

export function ProjectFooterNav({prev, next}: {prev: Item; next: Item}) {
  return (
    <nav className="mt-16 flex justify-between gap-6 border-t border-white/10 pt-8">
      <Link href={`/work/${prev.slug}`} className="group min-w-0">
        <span className="block text-xs uppercase tracking-widest text-white/30">← Previous</span>
        <span className="mt-1 block truncate text-lg font-light text-white/80 transition-colors group-hover:text-white">
          {prev.title}
        </span>
      </Link>
      <Link href={`/work/${next.slug}`} className="group min-w-0 text-right">
        <span className="block text-xs uppercase tracking-widest text-white/30">Next →</span>
        <span className="mt-1 block truncate text-lg font-light text-white/80 transition-colors group-hover:text-white">
          {next.title}
        </span>
      </Link>
    </nav>
  )
}
