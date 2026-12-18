import {ImageResponse} from 'next/og'

export const size = {width: 180, height: 180}
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{width: '100%', height: '100%', display: 'flex', background: '#000'}}>
        <svg viewBox="0 0 64 64" width="180" height="180">
          <path d="M11 45V19l10 15 10-15v26M38 19v26M53 19 39 34M44 29l10 16" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="square" />
        </svg>
      </div>
    ),
    size,
  )
}
