// [MX] K-578 A + K-571 C (2026-12-12): no sign-in, no leaderboard, nothing is sent to a server.
// Results stay in this browser (localStorage) and feed the "My Results" panel only.

export interface ScoreEntry {
  level: number          // 1-4 = monopoly, 5-8 = supply-demand (SD level N = score level N+4)
  score: number
  accuracy_points: number
  time_bonus: number
  quiz_points: number
  time_taken_seconds: number
  scenario_id: string
}

export interface MyScoreRow extends ScoreEntry {
  created_at: string
}

const STORAGE_KEY = 'meg-scores-v1'
const MAX_ROWS = 100

function readRows(): MyScoreRow[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const rows = raw ? JSON.parse(raw) : []
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

export function submitScore(entry: ScoreEntry): void {
  try {
    const rows = [{ ...entry, created_at: new Date().toISOString() }, ...readRows()].slice(0, MAX_ROWS)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows))
  } catch {
    // storage full or blocked (private mode): the game still works, the result is just not kept
  }
}

// All results saved in this browser, newest first
export function fetchMyScores(): MyScoreRow[] {
  return readRows()
}

export function calcAccuracyPoints(playerQ: number, optimalQ: number): number {
  const pct = Math.abs(playerQ - optimalQ) / optimalQ
  if (pct <= 0.02) return 500
  if (pct <= 0.05) return 420
  if (pct <= 0.10) return 320
  if (pct <= 0.20) return 200
  if (pct <= 0.30) return 100
  return 30
}

export function calcTimeBonus(secondsRemaining: number, totalSeconds = 120): number {
  return Math.round(Math.max(0, secondsRemaining / totalSeconds) * 300)
}

// Helper: convert score level to game name + display level
export function levelToGame(level: number): { game: string; displayLevel: number } {
  if (level >= 21) return { game: 'Rugalmasság', displayLevel: level - 20 }
  if (level >= 13) return { game: 'Fogyasztáselmélet', displayLevel: level - 12 }
  if (level >= 9)  return { game: 'Költségek', displayLevel: level - 8 }
  if (level >= 5)  return { game: 'Kereslet-kínálat', displayLevel: level - 4 }
  return { game: 'Monopólium', displayLevel: level }
}
