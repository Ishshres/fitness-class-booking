import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClass } from '../hooks/useClass'
import { deleteClass } from '../services/classService'
import { useAuthStore } from '../store/authStore'
import { formatClassDate } from '../utils/formatDate'

export default function ClassDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const { fitnessClass, isLoading, error, reload } = useClass(Number(id))

  const [isConfirming, setIsConfirming] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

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
  const classId = fitnessClass.id

  async function handleDelete() {
    setDeleteError(null)
    setIsDeleting(true)

    try {
      await deleteClass(classId)
      navigate('/classes')
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Could not delete the class.')
    } finally {
      setIsDeleting(false)
    }
  }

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

      {token && (
        <div className="actions">
          <Link to={`/classes/${fitnessClass.id}/edit`} className="btn">
            Edit class
          </Link>
          {isConfirming ? (
            <div className="confirm" role="group" aria-label="Confirm delete">
              <p>Delete "{fitnessClass.title}"? This cannot be undone.</p>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Yes, delete'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsConfirming(false)}
                disabled={isDeleting}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setIsConfirming(true)}
            >
              Delete class
            </button>
          )}
        </div>
      )}
      {deleteError && <p role="alert" className="field-error">{deleteError}</p>}

      <p>
        <Link to="/classes">Back to all classes</Link>
      </p>
    </article>
  )
}