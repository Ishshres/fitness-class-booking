export type ClassCategory = 'Yoga' | 'HIIT' | 'Pilates' | 'Spin' | 'Strength'
export type ClassLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export interface FitnessClass {
  id: number
  title: string
  instructor: string
  category: ClassCategory
  level: ClassLevel
  date: string
  durationMinutes: number
  capacity: number
  booked: number
  location: string
  description: string
}

export type FitnessClassInput = Omit<FitnessClass, 'id'>

export const CLASS_CATEGORIES: readonly ClassCategory[] = ['Yoga', 'HIIT', 'Pilates', 'Spin', 'Strength']
export const CLASS_LEVELS: readonly ClassLevel[] = ['Beginner', 'Intermediate', 'Advanced']