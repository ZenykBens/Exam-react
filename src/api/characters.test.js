import { fetchCharacters } from './characters'

const BASE_URL = 'https://rickandmortyapi.com/api'

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('повертає список персонажів і викликає fetch із потрібним URL', async () => {
    const body = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez' }],
    }
    fetch.mockResolvedValue({ ok: true, status: 200, json: async () => body })

    const data = await fetchCharacters({ name: 'rick', status: 'alive', page: 2 })

    expect(data.results).toEqual(body.results)
    expect(fetch).toHaveBeenCalledWith(
      `${BASE_URL}/character?name=rick&status=alive&page=2`,
    )
  })

  it('на відповідь 404 повертає порожній список', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'There is nothing here' }),
    })

    const data = await fetchCharacters({ name: 'qwerty' })

    expect(data.results).toEqual([])
  })

  it('на відповідь 500 кидає помилку', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500 })

    await expect(fetchCharacters()).rejects.toThrow()
  })

  it('кидає помилку, якщо fetch відхилено', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(fetchCharacters()).rejects.toThrow('Failed to fetch')
  })
})
