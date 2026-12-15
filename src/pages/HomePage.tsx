import { Link } from 'react-router-dom'
import ClassCard from '../components/ClassCard'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClasses } from '../hooks/useClasses'

export default function HomePage() {
  const { classes, isLoading, error, reload } = useClasses()
  if (isLoading) {
    return (
      <>
        <h1>Book your next fitness class</h1>
        <LoadingSpinner message="Loading classes..." />
      </>
    )
  }
  if (error) {
    return (
      <>
        <h1>Book your next fitness class</h1>
        <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  if (classes.length === 0) {
    return (
      <>
        <h1>Book your next fitness class</h1>
        <p>No classes available.</p>
      </>
    )
  }

  return (
    <>
      <h1>Book your next fitness class</h1>
      <p>Yoga, HIIT, Pilates, Spin and Strength classes for every level.</p>

      <h2>Coming up soon</h2>
      <div className="card-grid">
        {classes.slice(0, 3).map((item) => (
          <ClassCard key={item.id} fitnessClass={item} />
        ))}
      </div>

      <p>
        <Link to="/classes">See all classes</Link>
      </p>
    </>
  )

}