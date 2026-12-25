import type { FitnessClass, FitnessClassInput } from '../types/fitnessClass'

export function makeInput(overrides: Partial<FitnessClassInput> = {}): FitnessClassInput {
  return {
    title: 'Morning Yoga Flow',
    instructor: 'Priya Sharma',
    category: 'Yoga',
    level: 'Beginner',
    date: '2027-01-12T07:30:00',
    durationMinutes: 60,
    capacity: 20,
    booked: 12,
    location: 'Studio A',
    description: 'A gentle flow.',
    ...overrides,
  }
}

export function makeClass(overrides: Partial<FitnessClass> = {}): FitnessClass {
  return { id: 1, ...makeInput(), ...overrides }
}