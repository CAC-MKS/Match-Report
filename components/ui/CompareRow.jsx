'use client'

import { useState } from 'react'
import { teamTextClass } from '../../lib/teamColor.js'

// Parse a comparable numeric value out of common formats: number, "84%", "37/55"
const parseScore = (v) => {
  if (v == null) return null
  if (typeof v === 'number') return v
  const s = String(v).trim()
  if (s.endsWith('%')) return parseFloat(s.slice(0, -1))
  if (s.includes('/')) return parseFloat(s.split('/')[0])
  const n = parseFloat(s)
  return Number.isFinite(n) ? n : null
}

// leftTeamId / rightTeamId: the actual team_id rendered on each side, used to
// resolve MKS-green-vs-opponent-gray colors. Falls back to the old static
// blue/red if the caller doesn't have a team_id to pass (e.g. generic use).
export default function CompareRow({ label, homeVal, awayVal, highlight = false, info, lowerIsBetter = false, compareBetter = true, onLabelClick = null, leftTeamId, rightTeamId }) {
  const [show, setShow] = useState(false)

  let better = null
  if (compareBetter) {
    const h = parseScore(homeVal)
    const a = parseScore(awayVal)
    if (h != null && a != null && h !== a) {
      const homeBetter = lowerIsBetter ? h < a : h > a
      better = homeBetter ? 'home' : 'away'
    }
  }
  const WIN = '#006032'
  const winLine = `inline-block pb-0.5 border-b-[3px]`
  const leftClass = leftTeamId !== undefined ? teamTextClass(leftTeamId) : 'text-black'
  const rightClass = rightTeamId !== undefined ? teamTextClass(rightTeamId) : 'text-black'

  return (
    <div className={`flex items-center justify-between border-b-2 border-dashed border-black/30 last:border-0 py-2.5 ${highlight ? 'bg-[#fdc300] -mx-4 px-4 border-solid border-black border-y-2' : ''}`}>
      <div className={`w-1/3 text-left font-black text-lg ${leftClass}`}>
        <span className={better === 'home' ? winLine : ''} style={better === 'home' ? { borderColor: WIN } : {}}>{homeVal}</span>
      </div>
      <div className="w-1/3 text-center text-[10px] sm:text-[11px] font-black uppercase text-black/50 tracking-widest leading-tight relative">
        {onLabelClick ? (
          <button
            type="button"
            onClick={onLabelClick}
            className="hover:text-black underline decoration-dotted decoration-black/40 underline-offset-4 hover:decoration-black focus:outline-none focus:text-black"
            title="Click to view pitch map"
          >{label}</button>
        ) : label}
        {info && (
          <span className="relative inline-block ml-1 align-middle">
            <button
              onMouseEnter={() => setShow(true)}
              onMouseLeave={() => setShow(false)}
              onFocus={() => setShow(true)}
              onBlur={() => setShow(false)}
              className="text-black/40 hover:text-black leading-none focus:outline-none"
              style={{ fontSize: '11px' }}
              aria-label={`Info: ${label}`}
            >ⓘ</button>
            {show && (
              <span className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-black text-white text-[10px] font-normal normal-case tracking-normal leading-snug px-3 py-2 border-2 border-black shadow-[3px_3px_0px_0px_#fdc300] pointer-events-none">
                {info}
              </span>
            )}
          </span>
        )}
      </div>
      <div className={`w-1/3 text-right font-black text-lg ${rightClass}`}>
        <span className={better === 'away' ? winLine : ''} style={better === 'away' ? { borderColor: WIN } : {}}>{awayVal}</span>
      </div>
    </div>
  )
}
