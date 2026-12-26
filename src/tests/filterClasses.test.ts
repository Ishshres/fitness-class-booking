import { describe, expect, it } from 'vitest'
import { filterClasses } from '../utils/filterClasses'
import { makeClass } from './fixtures'

const list = [
  makeClass({
    id: 1,
    title: 'Morning Yoga Flow',
    instructor: 'Priya Sharma',
    category: 'Yoga',
    level: 'Beginner',
  }),
  makeClass({
    id: 2,
    title: 'HIIT Blast',
    instructor: 'Marcus Lee',
    category: 'HIIT',
    level: 'Intermediate',
  }),
  makeClass({
    id: 3,
    title: 'Tabata Torch',
    instructor: 'Marcus Lee',
    category: 'HIIT',
    level: 'Advanced',
  }),
]

const noFilters = { query: '', category: 'All', level: 'All' }

const ids = (classes: { id: number }[]) => classes.map((item) => item.id)

describe('filterClasses', () => {
  it('returns every class when no filters are set', () => {
    expect(ids(filterClasses(list, noFilters))).toEqual([1, 2, 3])
  })

  it('searches the title and instructor, ignoring case', () => {
    expect(ids(filterClasses(list, { ...noFilters, query: 'marcus' }))).toEqual([2, 3])
    expect(ids(filterClasses(list, { ...noFilters, query: 'YOGA' }))).toEqual([1])
  })

  it('filters by category', () => {
    expect(ids(filterClasses(list, { ...noFilters, category: 'HIIT' }))).toEqual([2, 3])
  })

  it('requires a class to match every filter at once', () => {
    const result = filterClasses(list, { ...noFilters, category: 'HIIT', level: 'Advanced' })
    expect(ids(result)).toEqual([3])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterClasses(list, { ...noFilters, query: 'zzz' })).toEqual([])
  })
})