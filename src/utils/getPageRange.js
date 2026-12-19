export function getPageRange(current, total) {
  const last = Math.max(1, total || 1)
  const page = Math.min(Math.max(1, current || 1), last)

  return {
    current: page,
    total: last,
    hasPrev: page > 1,
    hasNext: page < last,
  }
}
