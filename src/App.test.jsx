import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { fetchCharacters } from './api/characters'

vi.mock('./api/characters')

function makeData(names = ['Rick Sanchez', 'Morty Smith'], pages = 3) {
  return {
    info: { count: names.length, pages, next: null, prev: null },
    results: names.map((name, index) => ({
      id: index + 1,
      name,
      status: 'Alive',
      species: 'Human',
      image: `https://example.com/${index + 1}.jpg`,
    })),
  }
}

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('показує індикатор завантаження, а потім картки', async () => {
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження')

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('надсилає запит із ім’ям після кліку на «Знайти»', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByLabelText(/пошук/i), 'rick')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))

    expect(fetchCharacters).toHaveBeenLastCalledWith({
      name: 'rick',
      status: '',
      page: 1,
    })
  })

  it('оновлює список після зміни фільтра', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockResolvedValueOnce(makeData())
      .mockResolvedValueOnce(makeData(['Birdperson'], 1))
    render(<App />)
    await screen.findAllByRole('article')

    await user.selectOptions(screen.getByLabelText('Статус'), 'Мертві')

    expect(await screen.findByText('Birdperson')).toBeInTheDocument()
    expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith({
      name: '',
      status: 'dead',
      page: 1,
    })
  })

  it('блокує «Назад» на першій сторінці, а «Вперед» змінює сторінку', async () => {
    const user = userEvent.setup()
    fetchCharacters.mockResolvedValue(makeData())
    render(<App />)
    await screen.findAllByRole('article')

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Вперед' }))

    expect(await screen.findByText('Сторінка 2 з 3')).toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
    )
  })

  it('показує повідомлення, якщо нічого не знайдено', async () => {
    fetchCharacters.mockResolvedValue({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    })
    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('показує помилку мережі, а «Повторити» повторює запит', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockRejectedValueOnce(new Error('network'))
      .mockResolvedValueOnce(makeData())
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Повторити' }))

    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenCalledTimes(2)
  })
})


it('демонстраційний тест навмисно падає', () => {
  expect(1).toBe(2)
})
