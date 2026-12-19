import { buildQuery } from './buildQuery'

describe('buildQuery', () => {
  it('формує рядок запиту з усіх параметрів', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      'name=rick&status=alive&page=2',
    )
  })

  it('пропускає порожні параметри', () => {
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('page=1')
    expect(buildQuery({ name: '   ' })).toBe('')
    expect(buildQuery()).toBe('')
  })

  it('кодує спецсимволи', () => {
    expect(buildQuery({ name: 'rick & morty' })).toBe('name=rick+%26+morty')
  })
})
