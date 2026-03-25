function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-[var(--theme-subtext)]">{label}</span>
      {hint ? <span className="mt-1 block text-xs text-[var(--theme-subtext)]">{hint}</span> : null}
      <div className="mt-2">{children}</div>
    </label>
  )
}

function SettingsPanel({ isOpen, settings, onClose, onChange }) {
  const update = (key, value, parseAsNumber = false) => {
    onChange((current) => ({
      ...current,
      [key]: parseAsNumber ? Number(value) : value,
    }))
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      <div
        className={`absolute inset-0 bg-[#6d546f]/25 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-[var(--theme-bg)] p-5 shadow-[-20px_0_60px_rgba(84,66,90,0.15)] transition-transform duration-300 sm:p-6 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-[0_24px_60px_var(--theme-shadow)] backdrop-blur-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[var(--theme-subtext)]">本地设置</p>
              <h2 className="mt-1 text-2xl font-black">工作节奏配置</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--theme-soft)] text-lg font-black text-[var(--theme-text)]"
              aria-label="关闭设置"
            >
              ×
            </button>
          </div>

          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="上班时间">
                <input
                  type="time"
                  value={settings.workStart}
                  onChange={(event) => update('workStart', event.target.value)}
                  className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none ring-0"
                />
              </Field>
              <Field label="下班时间">
                <input
                  type="time"
                  value={settings.workEnd}
                  onChange={(event) => update('workEnd', event.target.value)}
                  className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none ring-0"
                />
              </Field>
            </div>

            <Field label="午休时长" hint="单位：分钟，按班次中段自动扣除">
              <input
                type="number"
                min="0"
                value={settings.lunchBreakMinutes}
                onChange={(event) => update('lunchBreakMinutes', event.target.value, true)}
                className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none"
              />
            </Field>

            <Field label="月薪">
              <input
                type="number"
                min="0"
                step="100"
                value={settings.monthlySalary}
                onChange={(event) => update('monthlySalary', event.target.value, true)}
                className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="每月平均工作日">
                <input
                  type="number"
                  min="1"
                  step="0.25"
                  value={settings.workDaysPerMonth}
                  onChange={(event) => update('workDaysPerMonth', event.target.value, true)}
                  className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none"
                />
              </Field>
              <Field label="每日工时">
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={settings.dailyWorkHours}
                  onChange={(event) => update('dailyWorkHours', event.target.value, true)}
                  className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none"
                />
              </Field>
            </div>

            <Field label="发薪日" hint="每月几号发薪，自动计算下一个发薪日">
              <input
                type="number"
                min="1"
                max="31"
                value={settings.payday}
                onChange={(event) => update('payday', event.target.value, true)}
                className="w-full rounded-2xl border border-white/80 bg-white px-4 py-3 outline-none"
              />
            </Field>

            <Field label="节假日模块">
              <label className="flex items-center justify-between rounded-2xl bg-[var(--theme-soft)] px-4 py-3">
                <span className="text-sm font-bold">
                  {settings.showHolidayModule ? '显示下一个节假日' : '隐藏节假日卡片'}
                </span>
                <input
                  type="checkbox"
                  checked={settings.showHolidayModule}
                  onChange={(event) => update('showHolidayModule', event.target.checked)}
                  className="h-5 w-5 rounded"
                />
              </label>
            </Field>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default SettingsPanel
