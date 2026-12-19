export function buildQuery({ name, status, page } = {}) {
  const params = new URLSearchParams()
  const trimmed = (name ?? '').trim()

  if (trimmed) params.set('name', trimmed)
  if (status) params.set('status', status)
  if (page) params.set('page', String(page))

  return params.toString()
}
