import { Link } from 'react-router-dom'
import type { FitnessClass } from '../types/fitnessClass'
import { formatClassDate } from '../utils/formatDate'

interface ClassCardProps {
  fitnessClass: FitnessClass
}

export default function ClassCard({ fitnessClass }: ClassCardProps) {
  const placesLeft = fitnessClass.capacity - fitnessClass.booked
  const isFull = placesLeft <= 0

  return (
    <article className="card">
      <h3>
        <Link to={`/classes/${fitnessClass.id}`}>{fitnessClass.title}</Link>
      </h3>
      <p>
        {fitnessClass.instructor} · {fitnessClass.category} · {fitnessClass.level}
      </p>
      <p>{formatClassDate(fitnessClass.date)}</p>
      <p className={isFull ? 'badge badge-full' : 'badge'}>
        {isFull ? 'Full' : `${placesLeft} places left`}
      </p>
    </article>
  )
}