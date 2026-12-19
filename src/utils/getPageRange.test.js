import { getPageRange } from './getPageRange'

describe('getPageRange', () => {
  it('на першій сторінці немає кроку назад', () => {
    expect(getPageRange(1, 5)).toEqual({
      current: 1,
      total: 5,
      hasPrev: false,
      hasNext: true,
    })
  })

  it('на останній сторінці немає кроку вперед', () => {
    expect(getPageRange(5, 5)).toMatchObject({ hasPrev: true, hasNext: false })
  })

  it('на середній сторінці доступні обидва напрями', () => {
    expect(getPageRange(3, 5)).toMatchObject({ hasPrev: true, hasNext: true })
  })

  it('виправляє значення поза межами', () => {
    expect(getPageRange(99, 5).current).toBe(5)
    expect(getPageRange(0, 5).current).toBe(1)
    expect(getPageRange(1, 0)).toMatchObject({ total: 1, hasNext: false })
  })
})
