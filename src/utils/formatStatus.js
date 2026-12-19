const LABELS = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  return LABELS[String(status).toLowerCase()] ?? LABELS.unknown
}
