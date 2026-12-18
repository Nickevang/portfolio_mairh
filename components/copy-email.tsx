'use client'

import {useState} from 'react'

export function CopyEmail({email}: {email: string}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/50 transition-colors hover:border-white/40 hover:text-white/90"
    >
      {copied ? 'Copied!' : 'Copy email'}
    </button>
  )
}
