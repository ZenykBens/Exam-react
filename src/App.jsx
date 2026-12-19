import { useEffect, useState } from 'react'
import { fetchCharacters } from './api/characters'
import CharacterList from './components/CharacterList'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'

export default function App() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [attempt, setAttempt] = useState(0)

  const [result, setResult] = useState({ key: null, data: null, error: false })

  const key = `${name}|${status}|${page}|${attempt}`

  useEffect(() => {
    let ignore = false

    fetchCharacters({ name, status, page })
      .then((data) => {
        if (!ignore) setResult({ key, data, error: false })
      })
      .catch(() => {
        if (!ignore) setResult({ key, data: null, error: true })
      })

    return () => {
      ignore = true
    }
  }, [key, name, status, page])

  const loading = result.key !== key
  const error = !loading && result.error
  const data = loading ? null : result.data

  const handleSearch = (value) => {
    setName(value)
    setPage(1)
  }

  const handleStatusChange = (value) => {
    setStatus(value)
    setPage(1)
  }

  const results = data?.results ?? []

  return (
    <main>
      <h1>Персонажі Rick and Morty</h1>

      <SearchBar
        status={status}
        onSearch={handleSearch}
        onStatusChange={handleStatusChange}
      />

      {loading && <p role="status">Завантаження…</p>}

      {error && (
        <div role="alert" className="error">
          <p>Не вдалося завантажити дані. Перевірте з’єднання.</p>
          <button type="button" onClick={() => setAttempt((n) => n + 1)}>
            Повторити
          </button>
        </div>
      )}

      {data && results.length === 0 && <p>Нічого не знайдено</p>}

      {results.length > 0 && (
        <>
          <CharacterList characters={results} />
          <Pagination
            page={page}
            totalPages={data.info.pages}
            onPrev={() => setPage((p) => p - 1)}
            onNext={() => setPage((p) => p + 1)}
          />
        </>
      )}
    </main>
  )
}
