import { describe, expect, it } from 'vitest'
import { validateClass, validateLogin } from '../utils/validation'
import { makeInput } from './fixtures'

describe('validateLogin', () => {
  it('accepts a valid email and password', () => {
    expect(validateLogin('instructor@fitbook.test', 'demo1234')).toEqual({})
  })

  it('requires both fields', () => {
    const errors = validateLogin('', '')
    expect(errors.email).toBe('Enter your email address.')
    expect(errors.password).toBe('Enter your password.')
  })

  it('rejects an email without a domain', () => {
    expect(validateLogin('abc', 'demo1234').email).toContain('valid email')
  })

  it('rejects a short password', () => {
    expect(validateLogin('a@b.com', '123').password).toContain('at least 6')
  })
})

describe('validateClass', () => {
  it('accepts a valid class', () => {
    expect(validateClass(makeInput())).toEqual({})
  })

  it('rejects more booked places than capacity', () => {
    const errors = validateClass(makeInput({ capacity: 10, booked: 11 }))
    expect(errors.booked).toContain('more than the capacity')
  })

  it('treats an empty duration (NaN) as an error', () => {
    const errors = validateClass(makeInput({ durationMinutes: NaN }))
    expect(errors.durationMinutes).toBe('Enter the class length in minutes.')
  })
})