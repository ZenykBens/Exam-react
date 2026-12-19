import { getPageRange } from '../utils/getPageRange'

export default function Pagination({ page, totalPages, onPrev, onNext }) {
  const { current, total, hasPrev, hasNext } = getPageRange(page, totalPages)

  return (
    <nav className="pagination" aria-label="Пагінація">
      <button type="button" onClick={onPrev} disabled={!hasPrev}>
        Назад
      </button>
      <span>
        Сторінка {current} з {total}
      </span>
      <button type="button" onClick={onNext} disabled={!hasNext}>
        Вперед
      </button>
    </nav>
  )
}
