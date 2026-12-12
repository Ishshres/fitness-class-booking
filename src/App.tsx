import { useClasses } from './hooks/useClasses'

function App() {
  const { classes, isLoading, error, reload } = useClasses()

  if (isLoading) return <p>Loading classes...</p>

  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button onClick={reload}>Try again</button>
      </div>
    )
  }

  if (classes.length === 0) return <p>No classes found.</p>

  return (
    <ul>
      {classes.map((item) => (
        <li key={item.id}>
          {item.title} with {item.instructor}
        </li>
      ))}
    </ul>
  )
}

export default App
