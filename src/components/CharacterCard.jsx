import { formatStatus } from '../utils/formatStatus'

export default function CharacterCard({ character }) {
  const { name, status, species, image } = character

  return (
    <article className="card">
      <img src={image} alt={name} loading="lazy" />
      <div className="card-body">
        <h2>{name}</h2>
        <p>Статус: {formatStatus(status)}</p>
        <p>Вид: {species}</p>
      </div>
    </article>
  )
}
