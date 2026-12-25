import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ClassCard from '../components/ClassCard'
import type { FitnessClass } from '../types/fitnessClass'
import { makeClass } from './fixtures'

function renderCard(overrides: Partial<FitnessClass> = {}) {
  render(
    <MemoryRouter>
      <ClassCard fitnessClass={makeClass(overrides)} />
    </MemoryRouter>,
  )
}

describe('ClassCard', () => {
  it('links the title to the class detail page', () => {
    renderCard({ id: 7, title: 'Tabata Torch' })
    expect(screen.getByRole('link', { name: 'Tabata Torch' })).toHaveAttribute('href', '/classes/7')
  })

  it('shows how many places are left', () => {
    renderCard({ capacity: 20, booked: 12 })
    expect(screen.getByText('8 places left')).toBeInTheDocument()
  })

  it('shows a Full badge when no places are left', () => {
    renderCard({ capacity: 10, booked: 10 })
    expect(screen.getByText('Full')).toBeInTheDocument()
  })
})