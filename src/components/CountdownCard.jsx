function CountdownCard({ stats }) {
  return (
    <section className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-[var(--theme-card)] p-6 shadow-[0_24px_80px_var(--theme-shadow)] backdrop-blur-xl sm:p-8">
      <div className="absolute right-0 top-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-[color-mix(in_srgb,var(--theme-highlight)_48%,transparent)] blur-3xl" />
      <div className="absolute bottom-0 left-0 h-40 w-40 -translate-x-12 translate-y-14 rounded-full bg-[color-mix(in_srgb,var(--theme-accent)_38%,transparent)] blur-3xl" />

      <div className="relative">
        <p className="inline-flex rounded-full bg-white/75 px-3 py-1 text-sm font-bold text-[var(--theme-subtext)] shadow-sm">
          今日重点事项
        </p>

        <h2 className="mt-6 text-xl font-extrabold text-[var(--theme-subtext)] sm:text-2xl">
          {stats.countdownTitle}
        </h2>
        <div className="display-font mt-4 text-5xl leading-none font-extrabold tracking-tight sm:text-7xl">
          {stats.countdownDisplay}
        </div>

        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--theme-subtext)] sm:text-lg">
          {stats.countdownHint}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[1.5rem] bg-white/75 p-4 shadow-sm">
            <p className="text-sm font-semibold text-[var(--theme-subtext)]">现在状态</p>
            <p className="mt-2 text-lg font-extrabold">{stats.statusText}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white/75 p-4 shadow-sm">
            <p className="text-sm font-semibold text-[var(--theme-subtext)]">下班时间</p>
            <p className="mt-2 text-lg font-extrabold">{stats.workEndTime}</p>
          </div>
          <div className="rounded-[1.5rem] bg-white/75 p-4 shadow-sm">
            <p className="text-sm font-semibold text-[var(--theme-subtext)]">小提示</p>
            <p className="mt-2 text-lg font-extrabold">{stats.tipText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CountdownCard
