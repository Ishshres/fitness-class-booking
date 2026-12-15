import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClass } from '../hooks/useClass'
import { formatClassDate } from '../utils/formatDate'

export default function ClassDetailPage() {
  const { id } = useParams()
  const { fitnessClass, isLoading, error, reload } = useClass(Number(id))

  if (isLoading) {
    return <LoadingSpinner message="Loading class details..." />
  }

  if (error || !fitnessClass) {
    return (
      <>
        <ErrorMessage message={error ?? 'That class could not be found.'} onRetry={reload} />
        <p>
          <Link to="/classes">Back to all classes</Link>
        </p>
      </>
    )
  }

  const placesLeft = fitnessClass.capacity - fitnessClass.booked

  return (
    <article>
      <h1>{fitnessClass.title}</h1>
      <p>{fitnessClass.description}</p>

      <dl>
        <dt>Instructor</dt>
        <dd>{fitnessClass.instructor}</dd>

        <dt>Category</dt>
        <dd>{fitnessClass.category}</dd>

        <dt>Level</dt>
        <dd>{fitnessClass.level}</dd>

        <dt>When</dt>
        <dd>{formatClassDate(fitnessClass.date)}</dd>
        
        <dt>Duration</dt>
        <dd>{fitnessClass.durationMinutes} minutes</dd>
        
        <dt>Location</dt>
        <dd>{fitnessClass.location}</dd>
        
        <dt>Availability</dt>
        <dd>
          
          {placesLeft > 0
            ? `${placesLeft} of ${fitnessClass.capacity} places left`
            : 'Full'}
        </dd>
      </dl>

      <p>
        <Link to="/classes">Back to all classes</Link>
      </p>
    </article>
  )
}