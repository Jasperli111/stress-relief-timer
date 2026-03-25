const second = 1000
const minute = 60 * second
const hour = 60 * minute
const day = 24 * hour

export function padNumber(value) {
  return String(value).padStart(2, '0')
}

export function parseTimeOnDate(baseDate, timeString) {
  const [hours, minutes] = timeString.split(':').map(Number)
  const next = new Date(baseDate)
  next.setHours(hours, minutes, 0, 0)
  return next
}

export function formatDigitalDuration(ms) {
  const safe = Math.max(ms, 0)
  const totalSeconds = Math.floor(safe / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return `${padNumber(hours)}:${padNumber(minutes)}:${padNumber(seconds)}`
}

export function formatCompactDuration(ms) {
  const safe = Math.max(ms, 0)
  const days = Math.floor(safe / day)
  const hours = Math.floor((safe % day) / hour)
  const minutes = Math.floor((safe % hour) / minute)

  if (days > 0) {
    return `${days}天 ${hours}小时 ${minutes}分`
  }

  if (hours > 0) {
    return `${hours}小时 ${minutes}分`
  }

  return `${Math.max(1, minutes)}分`
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0)
}

function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max)
}

function getLunchWindow(start, end, lunchBreakMinutes) {
  const lunchDuration = Math.max(lunchBreakMinutes, 0) * minute
  const midpoint = (start.getTime() + end.getTime()) / 2
  const lunchStart = midpoint - lunchDuration / 2
  const lunchEnd = lunchStart + lunchDuration

  return { lunchStart, lunchEnd, lunchDuration }
}

export function getWorkStatsForNow(now, settings) {
  const start = parseTimeOnDate(now, settings.workStart)
  const end = parseTimeOnDate(now, settings.workEnd)

  if (end <= start) {
    end.setDate(end.getDate() + 1)
  }

  const lunch = getLunchWindow(start, end, settings.lunchBreakMinutes)

  if (now < start) {
    return {
      phase: 'before-work',
      untilStartMs: start.getTime() - now.getTime(),
      remainingMs: end.getTime() - now.getTime(),
      workedMs: 0,
      progressPercent: 0,
      lunchDeducted: false,
      afterWorkMs: 0,
    }
  }

  if (now > end) {
    const rawMs = end.getTime() - start.getTime()
    const workedMs = Math.max(0, rawMs - lunch.lunchDuration)

    return {
      phase: 'after-work',
      untilStartMs: 0,
      remainingMs: 0,
      workedMs,
      progressPercent: 100,
      lunchDeducted: lunch.lunchDuration > 0,
      afterWorkMs: now.getTime() - end.getTime(),
    }
  }

  let workedMs = now.getTime() - start.getTime()
  let lunchDeducted = false

  if (lunch.lunchDuration > 0 && now.getTime() >= lunch.lunchEnd) {
    workedMs -= lunch.lunchDuration
    lunchDeducted = true
  } else if (lunch.lunchDuration > 0 && now.getTime() > lunch.lunchStart) {
    workedMs -= now.getTime() - lunch.lunchStart
  }

  const fullDayWorkMs = Math.max(1, settings.dailyWorkHours * hour)
  const progressPercent = clamp(Math.round((workedMs / fullDayWorkMs) * 100), 0, 100)

  return {
    phase: 'working',
    untilStartMs: 0,
    remainingMs: end.getTime() - now.getTime(),
    workedMs: Math.max(0, workedMs),
    progressPercent,
    lunchDeducted,
    afterWorkMs: 0,
  }
}

export function getNextFridayEnd(now, workEnd) {
  const friday = parseTimeOnDate(now, workEnd)
  const daysUntilFriday = (5 - now.getDay() + 7) % 7
  friday.setDate(now.getDate() + daysUntilFriday)

  if (daysUntilFriday === 0 && friday <= now) {
    friday.setDate(friday.getDate() + 7)
  }

  return friday
}

export function getNextPayday(now, payday) {
  const year = now.getFullYear()
  const month = now.getMonth()
  const currentMonthLastDay = new Date(year, month + 1, 0).getDate()
  const safeDay = Math.min(Math.max(payday, 1), currentMonthLastDay)
  const candidate = new Date(year, month, safeDay, 9, 0, 0, 0)

  if (candidate >= now) {
    return candidate
  }

  const nextMonthLastDay = new Date(year, month + 2, 0).getDate()
  const nextSafeDay = Math.min(Math.max(payday, 1), nextMonthLastDay)
  return new Date(year, month + 1, nextSafeDay, 9, 0, 0, 0)
}

export function getNextHoliday(now, holidays) {
  const startOfToday = new Date(now)
  startOfToday.setHours(0, 0, 0, 0)

  const parsed = holidays
    .map((holiday) => ({
      ...holiday,
      date: new Date(`${holiday.date}T00:00:00`),
      rawDate: holiday.date,
    }))
    .filter((holiday) => holiday.date >= startOfToday)
    .sort((a, b) => a.date - b.date)

  return parsed[0] ?? null
}

export function getMoodCopy(progressPercent) {
  if (progressPercent >= 100) {
    return {
      title: '今天辛苦了',
      description: '进度条已经跑满，剩下的事情交给休息和快乐。',
    }
  }

  if (progressPercent >= 75) {
    return {
      title: '快到终点啦',
      description: '已经非常接近下班，注意力可以开始慢慢回收。',
    }
  }

  if (progressPercent >= 40) {
    return {
      title: '稳定推进中',
      description: '节奏还不错，给自己一个小小的肯定。',
    }
  }

  return {
    title: '刚刚热机完成',
    description: '不用一下子冲太猛，顺顺地进入状态就可以。',
  }
}
