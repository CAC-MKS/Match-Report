// MKS Podlasie is always green, everywhere, regardless of which side they're
// drawn on (home/away is a fixture-by-fixture coin flip; the club's identity
// isn't). Set NEXT_PUBLIC_MKS_TEAM_ID once (see .env.local.example) and every
// component below resolves "is this team us?" from it instead of from
// home/away, which is what the codebase used to key colors off of.

const MKS_TEAM_ID = process.env.NEXT_PUBLIC_MKS_TEAM_ID

export const MKS_GREEN = '#006032'
export const MKS_GOLD = '#fdc300'
export const OPPONENT_BLACK = '#000000'

export function isMksTeam(teamId) {
  return !!MKS_TEAM_ID && String(teamId) === String(MKS_TEAM_ID)
}

// Hex values — for canvas/SVG drawing where Tailwind classes don't apply.
export function teamHex(teamId) {
  return isMksTeam(teamId) ? MKS_GREEN : OPPONENT_BLACK
}

// Tailwind class helpers — for JSX styling.
export function teamBgClass(teamId) {
  return isMksTeam(teamId) ? 'bg-mks-green' : 'bg-opponent'
}
export function teamTextClass(teamId) {
  return isMksTeam(teamId) ? 'text-mks-green' : 'text-opponent'
}
export function teamBorderClass(teamId) {
  return isMksTeam(teamId) ? 'border-mks-green' : 'border-opponent'
}
