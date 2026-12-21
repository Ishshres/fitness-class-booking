import type { FitnessClassInput } from '../types/fitnessClass'

export interface LoginErrors {
  email?: string
  password?: string
}

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {}

  if (email.trim() === '') {
    errors.email = 'Enter your email address.'
  } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.'
  }

  if (password === '') {
    errors.password = 'Enter your password.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.'
  }
  return errors
}

export type ClassErrors = Partial<Record<keyof FitnessClassInput, string>>

export function validateClass(values: FitnessClassInput): ClassErrors {
  const errors: ClassErrors = {}

  if (values.title.trim() === '') {
    errors.title = 'Enter a title for the class.'
  }

  if (values.instructor.trim() === '') {
    errors.instructor = 'Enter the instructor name.'
  }

  if (Number.isNaN(values.durationMinutes)) {
    errors.durationMinutes = 'Enter the class length in minutes.'
  } else if (values.durationMinutes < 15 || values.durationMinutes > 180) {
    errors.durationMinutes = 'Class length must be between 15 and 180 minutes.'
  }

  if (Number.isNaN(values.capacity)) {
    errors.capacity = 'Enter how many places the class has.'
  } else if (values.capacity < 1) {
    errors.capacity = 'Capacity must be at least 1.'
  }

  if (values.date === '') {
    errors.date = 'Enter a date and time for the class.'
  }

  if (Number.isNaN(values.booked)) {
    errors.booked = 'Enter how many places are already booked.'
  } else if (values.booked < 0) {
    errors.booked = "Booked places can't be negative."
  } else if (values.booked > values.capacity) {
    errors.booked = "Booked places can't be more than the capacity."
  }

  return errors
}