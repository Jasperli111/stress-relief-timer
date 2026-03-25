import { useEffect, useMemo, useState } from 'react'

const baseMessages = [
  '辛苦啦，先抱一下。',
  '摸鱼值 +1。',
  '打工人电量回升一点点。',
  '离周五又近了一点。',
  '今天也有认真活着，合格。',
  '喝口水，再继续也不迟。',
]

function MascotWidget() {
  const [clickCount, setClickCount] = useState(0)
  const [comboCount, setComboCount] = useState(0)
  const [message, setMessage] = useState('点点我，掉一点可爱能量。')
  const [effect, setEffect] = useState('mascot-breathe')
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (!comboCount) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setComboCount(0)
    }, 1800)

    return () => window.clearTimeout(timer)
  }, [comboCount])

  const moodText = useMemo(() => {
    if (clickCount >= 30) {
      return '你已经把小玩偶rua到发光了。'
    }

    if (clickCount >= 12) {
      return '今日互动度超标，情绪补给很稳定。'
    }

    return '办公桌边上的陪伴型挂件。'
  }, [clickCount])

  const handleClick = () => {
    const nextCombo = comboCount + 1
    const nextClickCount = clickCount + 1
    const pool =
      nextCombo >= 6
        ? ['连击成功，快乐暴击。', '隐藏彩蛋触发：今天值得早点收工。']
        : baseMessages
    const nextMessage = pool[Math.floor(Math.random() * pool.length)]

    setClickCount(nextClickCount)
    setComboCount(nextCombo)
    setMessage(nextMessage)
    setEffect(nextCombo % 2 === 0 ? 'mascot-bounce' : 'mascot-shake')
    setParticles((current) => [
      ...current,
      ...Array.from({ length: nextCombo >= 6 ? 5 : 3 }, (_, index) => ({
        id: `${Date.now()}-${index}`,
        left: 25 + Math.random() * 50,
        symbol: Math.random() > 0.5 ? '♥' : '✦',
      })),
    ])
  }

  useEffect(() => {
    if (effect === 'mascot-breathe') {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setEffect('mascot-breathe')
    }, 620)

    return () => window.clearTimeout(timer)
  }, [effect])

  useEffect(() => {
    if (!particles.length) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setParticles((current) => current.slice(-10))
    }, 1400)

    return () => window.clearTimeout(timer)
  }, [particles])

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-[0_24px_60px_var(--theme-shadow)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[var(--theme-subtext)]">情绪补给挂件</p>
          <h2 className="mt-1 text-2xl font-black">摸摸小玩偶</h2>
        </div>
        <div className="rounded-full bg-[var(--theme-soft)] px-4 py-2 text-sm font-bold text-[var(--theme-subtext)]">
          已互动 {clickCount} 次
        </div>
      </div>

      <div className="relative mt-6 flex min-h-72 items-center justify-center rounded-[1.75rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,247,243,0.88))]">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="sparkle pointer-events-none absolute bottom-20 text-xl font-black text-[var(--theme-accent)]"
            style={{ left: `${particle.left}%` }}
          >
            {particle.symbol}
          </span>
        ))}

        <button
          type="button"
          onClick={handleClick}
          className="group relative"
          aria-label="点击小玩偶"
        >
          <div
            className={`${effect} relative h-44 w-36 transition-transform duration-300 group-hover:scale-[1.03]`}
          >
            <div className="absolute left-5 top-3 h-10 w-10 rounded-full bg-[#f7c8a4]" />
            <div className="absolute right-5 top-3 h-10 w-10 rounded-full bg-[#f7c8a4]" />
            <div className="absolute left-1/2 top-5 h-24 w-24 -translate-x-1/2 rounded-[45%] bg-[#ffe1bf] shadow-inner shadow-[#f6c495]" />
            <div className="absolute left-8 top-16 h-3 w-3 rounded-full bg-[#5b4b5b]" />
            <div className="absolute right-8 top-16 h-3 w-3 rounded-full bg-[#5b4b5b]" />
            <div className="absolute left-1/2 top-20 h-3 w-4 -translate-x-1/2 rounded-full bg-[#ff9f9f]" />
            <div className="absolute left-1/2 top-24 h-2 w-8 -translate-x-1/2 rounded-full bg-[#9b6d74]" />
            <div className="absolute left-1/2 top-24 h-28 w-28 -translate-x-1/2 rounded-[42%] bg-[#fff3d7] shadow-lg shadow-[#f2cda4]" />
            <div className="absolute left-4 top-32 h-14 w-10 rounded-full bg-[#fff3d7]" />
            <div className="absolute right-4 top-32 h-14 w-10 rounded-full bg-[#fff3d7]" />
            <div className="absolute left-8 top-44 h-12 w-8 rounded-full bg-[#f9d3b3]" />
            <div className="absolute right-8 top-44 h-12 w-8 rounded-full bg-[#f9d3b3]" />
            <div className="absolute left-1/2 top-11 h-6 w-10 -translate-x-1/2 rounded-full bg-white/65 blur-md" />
          </div>
        </button>
      </div>

      <div className="mt-5 rounded-[1.5rem] bg-[var(--theme-soft)] px-4 py-3">
        <p className="text-sm font-bold text-[var(--theme-subtext)]">随机鼓励</p>
        <p className="mt-1 text-base font-extrabold">{message}</p>
      </div>

      <p className="mt-4 text-sm leading-6 text-[var(--theme-subtext)]">{moodText}</p>
    </section>
  )
}

export default MascotWidget
