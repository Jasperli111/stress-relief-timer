import { useEffect, useMemo, useState } from 'react'
import {
  formatCompactDuration,
  formatCurrency,
  formatDigitalDuration,
  getMoodCopy,
  getNextHoliday,
  getNextPayday,
  getNextFridayEnd,
  getWorkStatsForNow,
  padNumber,
} from '../utils/time'

export function useWorkStats(settings, holidays) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  return useMemo(() => {
    const work = getWorkStatsForNow(now, settings)
    const nextFriday = getNextFridayEnd(now, settings.workEnd)
    const nextPayday = getNextPayday(now, settings.payday)
    const nextHoliday = getNextHoliday(now, holidays)
    const hourlyRate =
      settings.workDaysPerMonth > 0 && settings.dailyWorkHours > 0
        ? settings.monthlySalary /
          settings.workDaysPerMonth /
          settings.dailyWorkHours
        : 0
    const earnedToday = (Math.max(work.workedMs, 0) / 3600000) * hourlyRate
    const mood = getMoodCopy(work.progressPercent)

    let countdownTitle = '距离下班还有'
    let countdownDisplay = formatDigitalDuration(work.remainingMs)
    let countdownHint = `从 ${settings.workStart} 到 ${settings.workEnd}，今天也在认真推进中。`
    let statusText = '正在稳稳打卡'
    let tipText = '记得眨眼和喝水'

    if (work.phase === 'before-work') {
      countdownTitle = '距离上班还有'
      countdownDisplay = formatDigitalDuration(work.untilStartMs)
      countdownHint = '还没开始上班，先让自己慢慢进入状态。'
      statusText = '准备上班中'
      tipText = '先吃好早餐'
    }

    if (work.phase === 'after-work') {
      countdownTitle = '今天已经下班'
      countdownDisplay = formatCompactDuration(work.afterWorkMs)
      countdownHint = '今天辛苦了，记得把脑袋从工作模式里拿出来。'
      statusText = '收工啦'
      tipText = '可以安排一点快乐'
    }

    const fridayDiff = nextFriday.getTime() - now.getTime()
    const paydayDiff = nextPayday.getTime() - now.getTime()

    return {
      countdownTitle,
      countdownDisplay,
      countdownHint,
      statusText,
      tipText,
      workEndTime: settings.workEnd,
      workedDisplay:
        work.phase === 'before-work'
          ? '还没开始上班'
          : formatDigitalDuration(work.workedMs),
      workedHint:
        work.phase === 'before-work'
          ? '今天的努力值还没开始累计。'
          : work.lunchDeducted
            ? `已自动扣除 ${settings.lunchBreakMinutes} 分钟午休。`
            : '当前还没进入午休扣除阶段。',
      fridayDisplay:
        fridayDiff <= 0 ? '就是今天' : formatCompactDuration(fridayDiff),
      fridayHint:
        fridayDiff <= 0
          ? '再坚持一小会儿，本周任务就要清空啦。'
          : `再坚持 ${Math.max(0, Math.ceil(fridayDiff / 86400000))} 天，就更接近周末。`,
      earningsDisplay: formatCurrency(earnedToday),
      earningsHint: `按时薪 ${formatCurrency(hourlyRate)} 估算，金额实时更新。`,
      paydayDisplay:
        paydayDiff < 86400000
          ? `今天 ${padNumber(nextPayday.getDate())} 号`
          : `${Math.ceil(paydayDiff / 86400000)} 天`,
      paydayHint: `下一次发薪日：${nextPayday.getFullYear()}-${padNumber(nextPayday.getMonth() + 1)}-${padNumber(nextPayday.getDate())}`,
      holidayDisplay: nextHoliday
        ? `${nextHoliday.name} · ${Math.ceil((nextHoliday.date.getTime() - now.getTime()) / 86400000)} 天`
        : '未配置',
      holidayHint: nextHoliday
        ? `下一个节假日是 ${nextHoliday.name}（${nextHoliday.rawDate}）。`
        : '可以在 holidays.js 里继续补充日期。',
      progressPercent: work.progressPercent,
      progressLabel: work.phase === 'after-work' ? '今日任务已收尾' : `已完成 ${work.progressPercent}%`,
      progressHint:
        work.phase === 'before-work'
          ? '倒计时还没开始跑，先给自己一点启动缓冲。'
          : work.phase === 'after-work'
            ? '今天的工作时段已经结束，可以准备切换到生活频道。'
            : '进度条不是 KPI，只是提醒你已经做了不少事。',
      moodTitle: mood.title,
      moodHint: mood.description,
    }
  }, [holidays, now, settings])
}
