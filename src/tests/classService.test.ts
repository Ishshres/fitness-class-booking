import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createClass, deleteClass, getClasses, resetClassStore } from '../services/classService'
import { makeClass, makeInput } from './fixtures'

const sample = [makeClass({ id: 1 }), makeClass({ id: 2, title: 'HIIT Blast' })]

describe('classService', () => {
  beforeEach(() => {
    resetClassStore()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => sample }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads classes from the JSON file', async () => {
    const result = await getClasses()
    expect(result).toHaveLength(2)
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('throws a readable error when the file cannot be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))
    await expect(getClasses()).rejects.toThrow('Could not load classes (status 404).')
  })

  it('creates a class with the next free id', async () => {
    const created = await createClass(makeInput({ title: 'Evening Stretch' }))
    expect(created.id).toBe(3)
    expect(await getClasses()).toHaveLength(3)
  })

  it('deletes a class', async () => {
    await deleteClass(1)
    const remaining = await getClasses()
    expect(remaining.map((item) => item.id)).toEqual([2])
  })
})