export const storageKey = 'stress-relief-timer:user-settings:v1'

export const defaultSettings = {
  workStart: '09:30',
  workEnd: '18:30',
  lunchBreakMinutes: 60,
  monthlySalary: 12000,
  workDaysPerMonth: 21.75,
  dailyWorkHours: 8,
  payday: 15,
  showHolidayModule: true,
  theme: 'cream',
}

export function loadSettings() {
  if (typeof window === 'undefined') {
    return defaultSettings
  }

  const saved = window.localStorage.getItem(storageKey)

  if (!saved) {
    return defaultSettings
  }

  try {
    return { ...defaultSettings, ...JSON.parse(saved) }
  } catch {
    return defaultSettings
  }
}

export function saveSettings(settings) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(storageKey, JSON.stringify(settings))
}
