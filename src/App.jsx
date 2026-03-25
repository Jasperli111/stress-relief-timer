import { useEffect, useState } from 'react'
import CountdownCard from './components/CountdownCard'
import MascotWidget from './components/MascotWidget'
import SettingsPanel from './components/SettingsPanel'
import StatCard from './components/StatCard'
import { HOLIDAYS } from './data/holidays'
import { useWorkStats } from './hooks/useWorkStats'
import { loadSettings, saveSettings } from './utils/storage'

function App() {
  const [settings, setSettings] = useState(loadSettings)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const stats = useWorkStats(settings, HOLIDAYS)

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const themeAccent =
    settings.theme === 'pink'
      ? 'from-[var(--theme-accent)] to-[var(--theme-highlight)]'
      : 'from-[var(--theme-highlight)] to-[var(--theme-accent)]'

  return (
    <div
      data-theme={settings.theme}
      className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.96),rgba(255,255,255,0)_42%),var(--theme-bg)] text-[var(--theme-text)] transition-colors duration-500"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-12 h-56 w-56 rounded-full bg-[var(--theme-glow)] blur-3xl" />
        <div className="absolute right-[-4rem] top-28 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--theme-accent)_35%,transparent)] blur-3xl" />
        <div className="absolute bottom-[-5rem] left-1/3 h-64 w-64 rounded-full bg-[color-mix(in_srgb,var(--theme-highlight)_42%,transparent)] blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex rounded-full border border-white/60 bg-white/70 px-3 py-1 text-sm font-medium text-[var(--theme-subtext)] shadow-sm backdrop-blur">
              上班解压倒计时器
            </p>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              打工人情绪补给站
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--theme-subtext)] sm:text-base">
              一个挂在桌面边上的小网页，帮你盯着下班、记录今天的努力值，顺手补一点可爱能量。
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setSettings((current) => ({
                  ...current,
                  theme: current.theme === 'cream' ? 'pink' : 'cream',
                }))
              }
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 text-sm font-semibold text-[var(--theme-text)] shadow-lg shadow-[var(--theme-shadow)] backdrop-blur transition hover:-translate-y-0.5"
              aria-label="切换主题"
            >
              <span className={`h-3 w-3 rounded-full bg-gradient-to-br ${themeAccent}`} />
              {settings.theme === 'cream' ? '切到粉色' : '切到奶油'}
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/80 text-[var(--theme-text)] shadow-lg shadow-[var(--theme-shadow)] backdrop-blur transition hover:-translate-y-0.5"
              aria-label="打开设置"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7Z" />
                <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.7-.9 1 1 0 0 0-1 .2l-.2.1a2 2 0 0 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.7 1 1 0 0 0-.2-1L4.8 8a2 2 0 0 1 2.8-2.8l.2.1a1 1 0 0 0 1 .2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6h.2a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.7Z" />
              </svg>
            </button>
          </div>
        </header>

        <section className="grid flex-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <CountdownCard stats={stats} />

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard
                title="今天已工作"
                value={stats.workedDisplay}
                description={stats.workedHint}
                tone="peach"
              />
              <StatCard
                title="距离周五"
                value={stats.fridayDisplay}
                description={stats.fridayHint}
                tone="mint"
              />
              <StatCard
                title="今天赚了多少"
                value={stats.earningsDisplay}
                description={stats.earningsHint}
                tone="blue"
              />
              <StatCard
                title="距离发薪日"
                value={stats.paydayDisplay}
                description={stats.paydayHint}
                tone="pink"
              />
              {settings.showHolidayModule && (
                <StatCard
                  title="下一个节假日"
                  value={stats.holidayDisplay}
                  description={stats.holidayHint}
                  tone="yellow"
                />
              )}
              <StatCard
                title="今日情绪状态"
                value={stats.moodTitle}
                description={stats.moodHint}
                tone="lavender"
              />
            </section>
          </div>

          <aside className="relative">
            <div className="sticky top-6 space-y-6">
              <div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-[0_24px_80px_var(--theme-shadow)] backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--theme-subtext)]">
                      今日进度条
                    </p>
                    <h2 className="mt-1 text-2xl font-black">{stats.progressLabel}</h2>
                  </div>
                  <div className="rounded-full bg-[var(--theme-soft)] px-4 py-2 text-sm font-semibold text-[var(--theme-subtext)]">
                    {stats.progressPercent}%
                  </div>
                </div>

                <div className="mt-5 h-4 overflow-hidden rounded-full bg-white/75">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,var(--theme-accent),var(--theme-highlight))] transition-[width] duration-700"
                    style={{ width: `${stats.progressPercent}%` }}
                  />
                </div>

                <p className="mt-4 text-sm leading-6 text-[var(--theme-subtext)]">
                  {stats.progressHint}
                </p>
              </div>

              <MascotWidget />
            </div>
          </aside>
        </section>
      </main>

      <SettingsPanel
        isOpen={isSettingsOpen}
        settings={settings}
        onClose={() => setIsSettingsOpen(false)}
        onChange={setSettings}
      />
    </div>
  )
}

export default App
