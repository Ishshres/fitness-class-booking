import { useState } from 'react'
import type { FormEvent } from 'react'
import { CLASS_CATEGORIES, CLASS_LEVELS } from '../types/fitnessClass'
import type { ClassCategory, ClassLevel, FitnessClassInput } from '../types/fitnessClass'
import { validateClass } from '../utils/validation'
import FormField from './FormField'

// Values are kept as strings so a number input can be empty while the user types.
type FormValues = Record<keyof FitnessClassInput, string>

const emptyValues: FormValues = {
  title: '',
  instructor: '',
  category: 'Yoga',
  level: 'Beginner',
  date: '',
  durationMinutes: '60',
  capacity: '20',
  booked: '0',
  location: '',
  description: '',
}

function toFormValues(input: FitnessClassInput): FormValues {
  return {
    ...input,
    durationMinutes: String(input.durationMinutes),
    capacity: String(input.capacity),
    booked: String(input.booked),
  }
}

// An empty string must become NaN, because Number('') is 0 and would pass validation.
const toNumber = (text: string): number => (text.trim() === '' ? NaN : Number(text))

function toInput(values: FormValues): FitnessClassInput {
  return {
    ...values,
    category: values.category as ClassCategory,
    level: values.level as ClassLevel,
    durationMinutes: toNumber(values.durationMinutes),
    capacity: toNumber(values.capacity),
    booked: toNumber(values.booked),
  }
}

interface ClassFormProps {
  initialValues?: FitnessClassInput
  submitLabel: string
  onSubmit: (values: FitnessClassInput) => Promise<void>
}

export default function ClassForm({ initialValues, submitLabel, onSubmit }: ClassFormProps) {
  const [values, setValues] = useState<FormValues>(
    initialValues ? toFormValues(initialValues) : emptyValues,
  )
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const errors = validateClass(toInput(values))
  const isValid = Object.keys(errors).length === 0

  function setField(name: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
  }

  function touch(name: keyof FormValues) {
    setTouched((current) => ({ ...current, [name]: true }))
  }

  function errorFor(name: keyof FormValues) {
    return touched[name] ? errors[name] : undefined
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) return

    setSubmitError(null)
    setIsSubmitting(true)

    try {
      await onSubmit(toInput(values))
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField
        id="title"
        label="Title"
        value={values.title}
        onChange={(value) => setField('title', value)}
        onBlur={() => touch('title')}
        error={errorFor('title')}
      />
      <FormField
        id="instructor"
        label="Instructor"
        value={values.instructor}
        onChange={(value) => setField('instructor', value)}
        onBlur={() => touch('instructor')}
        error={errorFor('instructor')}
      />
      <FormField
        id="category"
        label="Category"
        value={values.category}
        onChange={(value) => setField('category', value)}
        onBlur={() => touch('category')}
        error={errorFor('category')}
        options={CLASS_CATEGORIES}
      />
      <FormField
        id="level"
        label="Level"
        value={values.level}
        onChange={(value) => setField('level', value)}
        onBlur={() => touch('level')}
        error={errorFor('level')}
        options={CLASS_LEVELS}
      />
      <FormField
        id="date"
        label="Date and time"
        value={values.date}
        onChange={(value) => setField('date', value)}
        onBlur={() => touch('date')}
        error={errorFor('date')}
        type="datetime-local"
      />
      <FormField
        id="durationMinutes"
        label="Duration (minutes)"
        value={values.durationMinutes}
        onChange={(value) => setField('durationMinutes', value)}
        onBlur={() => touch('durationMinutes')}
        error={errorFor('durationMinutes')}
        type="number"
      />
      <FormField
        id="capacity"
        label="Capacity"
        value={values.capacity}
        onChange={(value) => setField('capacity', value)}
        onBlur={() => touch('capacity')}
        error={errorFor('capacity')}
        type="number"
      />
      <FormField
        id="booked"
        label="Places already booked"
        value={values.booked}
        onChange={(value) => setField('booked', value)}
        onBlur={() => touch('booked')}
        error={errorFor('booked')}
        type="number"
      />
      <FormField
        id="location"
        label="Location"
        value={values.location}
        onChange={(value) => setField('location', value)}
        onBlur={() => touch('location')}
        error={errorFor('location')}
      />
      <FormField
        id="description"
        label="Description"
        value={values.description}
        onChange={(value) => setField('description', value)}
        onBlur={() => touch('description')}
        error={errorFor('description')}
        multiline
      />

      {submitError && <p role="alert" className="field-error">{submitError}</p>}
      <button type="submit" className="btn" disabled={!isValid || isSubmitting}>
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}