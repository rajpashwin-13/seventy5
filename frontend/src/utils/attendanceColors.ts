export const ATTENDANCE_THRESHOLDS = {
  shortage: 75,
  bunk: 80,
  safe: 85,
} as const

export function getAttendanceColor(
  percentage: number
): string {
  if (percentage < 75) {
    return 'var(--attendance-low)'
  }

  if (percentage > 85) {
    return 'var(--attendance-high)'
  }

  if (percentage <= 80) {
    const progress = ((percentage - 75) / 5) * 100

    return `color-mix(
      in srgb,
      var(--attendance-low),
      var(--attendance-mid) ${progress}%
    )`
  }

  const progress = ((percentage - 80) / 5) * 100

  return `color-mix(
    in srgb,
    var(--attendance-mid),
    var(--attendance-high) ${progress}%
  )`
}

export function getAttendanceStatus(
  percentage: number
): string {
  if (percentage < 75) {
    return 'Attendance shortage'
  }

  if (percentage > 85) {
    return 'Safe'
  }

  return 'Within range'
}