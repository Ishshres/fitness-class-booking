interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  type?: 'text' | 'number' | 'datetime-local' | 'search'
  options?: readonly string[]
  multiline?: boolean
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  options,
  multiline = false,
}: FormFieldProps) {
  const errorId = `${id}-error`
  const shared = {
    id,
    value,
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  let control
  if (options) {
    control = (
      <select {...shared} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    )
  } else if (multiline) {
    control = <textarea {...shared} rows={3} onChange={(e) => onChange(e.target.value)} />
  } else {
    control = <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {control}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}