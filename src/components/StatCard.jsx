const toneStyles = {
  peach: 'from-[#fff0e6] to-[#fff9f3]',
  mint: 'from-[#ebfff4] to-[#f7fffb]',
  blue: 'from-[#edf7ff] to-[#f6fbff]',
  pink: 'from-[#ffedf4] to-[#fff7fa]',
  yellow: 'from-[#fff8df] to-[#fffdf5]',
  lavender: 'from-[#f4efff] to-[#fcfaff]',
}

function StatCard({ title, value, description, tone = 'peach' }) {
  return (
    <article
      className={`rounded-[1.75rem] border border-white/70 bg-gradient-to-br ${toneStyles[tone]} p-5 shadow-[0_20px_50px_var(--theme-shadow)]`}
    >
      <p className="text-sm font-bold text-[var(--theme-subtext)]">{title}</p>
      <h3 className="mt-3 text-2xl font-black tracking-tight">{value}</h3>
      <p className="mt-3 text-sm leading-6 text-[var(--theme-subtext)]">{description}</p>
    </article>
  )
}

export default StatCard
