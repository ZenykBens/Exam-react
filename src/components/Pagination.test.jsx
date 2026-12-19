import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination from './Pagination'

describe('Pagination', () => {
  it('блокує «Назад» на першій сторінці', () => {
    render(<Pagination page={1} totalPages={3} onPrev={vi.fn()} onNext={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Вперед' })).toBeEnabled()
  })

  it('блокує «Вперед» на останній сторінці', () => {
    render(<Pagination page={3} totalPages={3} onPrev={vi.fn()} onNext={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Вперед' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled()
  })

  it('викликає обробники при кліку', async () => {
    const user = userEvent.setup()
    const onPrev = vi.fn()
    const onNext = vi.fn()
    render(<Pagination page={2} totalPages={3} onPrev={onPrev} onNext={onNext} />)

    await user.click(screen.getByRole('button', { name: 'Назад' }))
    await user.click(screen.getByRole('button', { name: 'Вперед' }))

    expect(onPrev).toHaveBeenCalledTimes(1)
    expect(onNext).toHaveBeenCalledTimes(1)
  })
})
