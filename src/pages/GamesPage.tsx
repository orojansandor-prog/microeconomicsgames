import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../lib/i18n'
import { GAMES } from '../lib/games-registry'
import { fetchMyScores, levelToGame } from '../lib/scores'

// ─── Types ────────────────────────────────────────────────────────────────────
// [MX] K-578 A (2026-12-12): no sign-in and no leaderboard; "My Results" reads this browser's saved results.
type Panel = 'games' | 'myscores'

// ─── Sub-components ───────────────────────────────────────────────────────────

function GameCards({ t }: { t: (hu: string, en: string) => string }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">{t('Játékok', 'Games')}</h2>
      <p className="text-sm text-slate-500 mb-6">{t('Válassz egy játékot a kezdéshez', 'Choose a game to start')}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {GAMES.map(game => (
          game.available
            ? (
              <Link
                key={game.slug}
                to={`/games/${game.slug}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-indigo-400 hover:shadow-md transition-all flex flex-col group"
              >
                {game.image && (
                  <div className="w-full h-36 overflow-hidden bg-slate-100">
                    <img
                      src={game.image}
                      alt={t(game.titleHu, game.titleEn)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  {!game.image && <div className="text-4xl mb-3">{game.icon}</div>}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{t(game.titleHu, game.titleEn)}</h3>
                  <p className="text-sm text-slate-500 mt-1 mb-4 flex-1">{t(game.descHu, game.descEn)}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {game.levels.map(l => (
                      <span key={l.id} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100">
                        {l.id}. {t(l.titleHu, l.titleEn)}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center justify-center gap-2 bg-indigo-600 group-hover:bg-indigo-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors w-full">
                    {t('Játszom!', 'Play!')}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </Link>
            )
            : (
              <div key={game.slug} className="bg-white rounded-2xl border border-slate-100 overflow-hidden opacity-50 flex flex-col">
                {game.image && (
                  <div className="w-full h-36 overflow-hidden bg-slate-100">
                    <img src={game.image} alt={t(game.titleHu, game.titleEn)} className="w-full h-full object-cover grayscale" />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  {!game.image && <div className="text-4xl mb-3">{game.icon}</div>}
                  <h3 className="text-lg font-bold text-slate-900">{t(game.titleHu, game.titleEn)}</h3>
                  <p className="text-sm text-slate-500 mt-1 mb-4 flex-1">{t(game.descHu, game.descEn)}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {game.levels.map(l => (
                      <span key={l.id} className="text-xs bg-slate-50 text-slate-400 px-2 py-0.5 rounded-full border border-slate-100">
                        {l.id}. {t(l.titleHu, l.titleEn)}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400 bg-slate-100 px-3 py-2 rounded-xl text-center">{t('Hamarosan', 'Coming soon')}</span>
                </div>
              </div>
            )
        ))}
      </div>
    </div>
  )
}

function MyScoresPanel({ t }: { t: (hu: string, en: string) => string }) {
  const [rows] = useState(() => fetchMyScores())
  const loading = false

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">{t('Saját eredményeim', 'My Results')}</h2>
      <p className="text-sm text-slate-500 mb-6">{t('A korábbi játékaid és pontjaid ezen az eszközön (a böngésződ tárolja, sehova nem küldjük)', 'Your previous games and scores on this device (kept by your browser, never sent anywhere)')}</p>

      {loading ? (
        <div className="text-center py-16 text-slate-400 text-sm">{t('Betöltés…', 'Loading…')}</div>
      ) : rows.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="text-5xl mb-4">🎮</div>
          <p className="text-slate-500 text-sm">{t('Még nincs lejátszott meccs. Válassz egy játékot!', 'No games played yet. Pick a game!')}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50 border-b border-slate-100">
                <th className="py-3 px-4 text-left">{t('Játék', 'Game')}</th>
                <th className="py-3 px-4 text-left hidden sm:table-cell">{t('Szint', 'Level')}</th>
                <th className="py-3 px-4 text-right">{t('Összpont', 'Score')}</th>
                <th className="py-3 px-4 text-right hidden md:table-cell">{t('Pontosság', 'Acc.')}</th>
                <th className="py-3 px-4 text-right hidden md:table-cell">{t('Idő', 'Time')}</th>
                <th className="py-3 px-4 text-right hidden md:table-cell">{t('Kvíz', 'Quiz')}</th>
                <th className="py-3 px-4 text-right hidden lg:table-cell">{t('Dátum', 'Date')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const { game, displayLevel } = levelToGame(row.level)
                const date = new Date(row.created_at).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })
                const scoreColor = row.score >= 800 ? 'text-emerald-600' : row.score >= 500 ? 'text-amber-600' : 'text-slate-700'
                return (
                  <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-slate-800">{game}</td>
                    <td className="py-3 px-4 text-slate-500 hidden sm:table-cell">{t(`${displayLevel}. szint`, `Level ${displayLevel}`)}</td>
                    <td className={`py-3 px-4 text-right font-black text-base ${scoreColor}`}>{row.score}</td>
                    <td className="py-3 px-4 text-right text-slate-400 text-xs hidden md:table-cell">{row.accuracy_points}</td>
                    <td className="py-3 px-4 text-right text-slate-400 text-xs hidden md:table-cell">{row.time_bonus}</td>
                    <td className="py-3 px-4 text-right text-slate-400 text-xs hidden md:table-cell">{row.quiz_points}</td>
                    <td className="py-3 px-4 text-right text-slate-400 text-xs hidden lg:table-cell">{date}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {rows.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: t('Lejátszott körök', 'Games played'), value: rows.length },
            { label: t('Legjobb eredmény', 'Best score'), value: Math.max(...rows.map(r => r.score)) },
            { label: t('Átlagos pont', 'Avg score'), value: Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length) },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
              <div className="text-2xl font-black text-indigo-600">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Main GamesPage ───────────────────────────────────────────────────────────
export default function GamesPage() {
  const { t, lang, setLang } = useI18n()
  const [panel, setPanel] = useState<Panel>('games')

  const NAV: { id: Panel; icon: string; labelHu: string; labelEn: string }[] = [
    { id: 'games',    icon: '🎮', labelHu: 'Játékok',          labelEn: 'Games' },
    { id: 'myscores', icon: '📊', labelHu: 'Saját eredményeim', labelEn: 'My Results' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      {/* ── Mobile topbar ────────────────────────────────────────────────── */}
      <header className="md:hidden flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-200 sticky top-0 z-40">
        <a href="/" className="flex items-center gap-2">
          <img src="/microeconomicsgameslogo1-256.jpg" width={256} height={256} alt="Home" className="h-8 w-auto" />
          <span className="font-black text-[10px] tracking-widest text-slate-700 uppercase leading-tight">PLAY · LEARN · MASTER!</span>
        </a>
        <div className="flex items-center gap-2">
          {/* Lang toggle */}
          <div className="flex gap-0.5 bg-slate-100 rounded-lg p-0.5 text-xs">
            <button onClick={() => setLang('hu')} className={`px-2 py-1 rounded-md font-semibold transition-colors ${lang === 'hu' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}>HU</button>
            <button onClick={() => setLang('en')} className={`px-2 py-1 rounded-md font-semibold transition-colors ${lang === 'en' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}>EN</button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">

      {/* ── Sidebar (desktop only) ───────────────────────────────────────── */}
      <aside className="hidden md:flex w-60 shrink-0 bg-white border-r border-slate-200 flex-col min-h-screen sticky top-0 h-screen">
        {/* Logo */}
        <div className="px-4 py-3 border-b border-slate-100">
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src="/microeconomicsgameslogo1-256.jpg" width={256} height={256} alt="MicroeconomicsGames" className="h-10 w-auto shrink-0" />
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-black text-[10px] tracking-widest text-slate-800 uppercase leading-tight">PLAY · LEARN · MASTER!</span>
              <span className="text-[8px] text-slate-400 font-medium leading-tight mt-0.5 truncate">AI powered · by <a href="https://orojansandor.hu" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-colors">Sándor Oroján</a></span>
            </div>
          </a>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(item => (
            <button
              key={item.id}
              onClick={() => setPanel(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                panel === item.id
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {t(item.labelHu, item.labelEn)}
            </button>
          ))}
        </nav>

        {/* Bottom: lang toggle + user */}
        <div className="px-4 py-4 border-t border-slate-100 space-y-3">
          {/* Language toggle */}
          <div className="flex gap-1 bg-slate-100 rounded-lg p-1 text-xs">
            <button
              onClick={() => setLang('hu')}
              className={`flex-1 py-1 rounded-md font-semibold transition-colors ${lang === 'hu' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}
            >HU</button>
            <button
              onClick={() => setLang('en')}
              className={`flex-1 py-1 rounded-md font-semibold transition-colors ${lang === 'en' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}
            >EN</button>
          </div>

        </div>
      </aside>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-3xl pb-24 md:pb-8">
        {panel === 'games'    && <GameCards t={t} />}
        {panel === 'myscores' && <MyScoresPanel t={t} />}
      </main>

      </div>{/* end flex flex-1 */}

      {/* ── Mobile bottom nav ────────────────────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex z-50 shadow-lg">
        {NAV.map(item => (
          <button
            key={item.id}
            onClick={() => setPanel(item.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 text-xs font-semibold transition-colors ${
              panel === item.id
                ? 'text-indigo-600'
                : 'text-slate-400'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="leading-none">{t(item.labelHu, item.labelEn).split(' ')[0]}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
