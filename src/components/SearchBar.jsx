import { useState } from 'react'

const STATUSES = [
  { value: '', label: 'Усі' },
  { value: 'alive', label: 'Живі' },
  { value: 'dead', label: 'Мертві' },
  { value: 'unknown', label: 'Невідомо' },
]

export default function SearchBar({ status, onSearch, onStatusChange }) {
  const [value, setValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label htmlFor="name">Пошук за ім’ям</label>
      <input
        id="name"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit">Знайти</button>

      <label htmlFor="status">Статус</label>
      <select
        id="status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        {STATUSES.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </form>
  )
}
