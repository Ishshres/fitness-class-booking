import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ErrorMessage from '../components/ErrorMessage'

describe('ErrorMessage', () => {
  it('shows the error message in an alert', () => {
    render(<ErrorMessage message="Something broke" />)

    expect(screen.getByRole('alert')).toHaveTextContent('Something broke')
  })

  it('calls onRetry when the Try again button is clicked', async () => {
    const onRetry = vi.fn()
    render(<ErrorMessage message="Something broke" onRetry={onRetry} />)

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('does not show a retry button when onRetry is not provided', () => {
    render(<ErrorMessage message="Something broke" />)

    expect(screen.queryByRole('button')).toBeNull()
  })
})