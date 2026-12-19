import { formatStatus } from './formatStatus'

describe('formatStatus', () => {
  it('повертає українську назву відомих статусів', () => {
    expect(formatStatus('alive')).toBe('Живий')
    expect(formatStatus('dead')).toBe('Мертвий')
    expect(formatStatus('unknown')).toBe('Невідомо')
  })

  it('не залежить від регістру', () => {
    expect(formatStatus('Alive')).toBe('Живий')
  })

  it('для невідомого значення дає запасний варіант', () => {
    expect(formatStatus('zombie')).toBe('Невідомо')
    expect(formatStatus(undefined)).toBe('Невідомо')
  })
})
