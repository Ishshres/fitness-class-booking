import type { FitnessClass } from '../types/fitnessClass'

export interface ClassFilters {
    query: string
    category: string // 'All' or a category name
    level: string // 'All' or a level name
}

export function filterClasses(classes: FitnessClass[], filters: ClassFilters): FitnessClass[] {
    const query = filters.query.trim().toLowerCase()

    return classes.filter((item) => {
        const matchesQuery =
            item.title.toLowerCase().includes(query) || item.instructor.toLowerCase().includes(query)
        const matchesCategory = filters.category === 'All' || item.category === filters.category
        const matchesLevel = filters.level === 'All' || item.level === filters.level

        return matchesQuery && matchesCategory && matchesLevel
    })
}