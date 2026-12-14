import ClassCard from '../components/ClassCard'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClasses } from '../hooks/useClasses'

export default function ClassListPage() {
  const { classes, isLoading, error, reload } = useClasses()
  if (isLoading) {
    return (
      <><h1>All classes</h1>
      <LoadingSpinner message="Loading classes..." />
      </>
    )
  }

  if (error) {
    return (
      <>
        <h1>All classes</h1> 
    <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  if (classes.length === 0) {
    return (
      <>
        <h1>All classes</h1>
        <p>No classes available.</p>
      </>
    )
  }

  return (
    <>
      <h1>All classes</h1>
      <div className="card-grid">
        {classes.map((item) => (<ClassCard key={item.id} fitnessClass={item} />))}
      </div>
    </>
  )
}