import { useState } from 'react'
import ClassCard from '../components/ClassCard'
import ErrorMessage from '../components/ErrorMessage'
import FormField from '../components/FormField'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClasses } from '../hooks/useClasses'
import { CLASS_CATEGORIES, CLASS_LEVELS } from '../types/fitnessClass'
import { filterClasses } from '../utils/filterClasses'
import type { ClassFilters } from '../utils/filterClasses'

const defaultFilters: ClassFilters = { query: '', category: 'All', level: 'All' }

export default function ClassListPage() {
  const { classes, isLoading, error, reload } = useClasses()
  const [filters, setFilters] = useState<ClassFilters>(defaultFilters)

  if (isLoading) {
    return (
      <>
        <h1>All classes</h1>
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

  const visible = filterClasses(classes, filters)

  return (
    <>
      <h1>All classes</h1>

      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <FormField
          id="search"
          label="Search by title or instructor"
          type="search"
          value={filters.query}
          onChange={(value) => setFilters({ ...filters, query: value })}
        />
        <FormField
          id="category-filter"
          label="Category"
          options={['All', ...CLASS_CATEGORIES]}
          value={filters.category}
          onChange={(value) => setFilters({ ...filters, category: value })}
        />
        <FormField
          id="level-filter"
          label="Level"
          options={['All', ...CLASS_LEVELS]}
          value={filters.level}
          onChange={(value) => setFilters({ ...filters, level: value })}
        />
      </form>

      <p aria-live="polite">
        {visible.length} of {classes.length} classes
      </p>

      {visible.length === 0 ? (
        <>
          <p>No classes match your filters.</p>
          <button type="button" className="btn" onClick={() => setFilters(defaultFilters)}>
            Clear filters
          </button>
        </>
      ) : (
        <div className="card-grid">
          {visible.map((item) => (
            <ClassCard key={item.id} fitnessClass={item} />
          ))}
        </div>
      )}
    </>
  )
}