import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Cursor Team Admin', () => {
  it('renders the admin heading and empty state', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /cursor team admin/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/no team members loaded yet/i)).toBeInTheDocument()
  })

  it('loads sample members when requested', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /load sample data/i }))

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('ada@example.com')).toBeInTheDocument()
    expect(screen.getByText('Sample data')).toBeInTheDocument()
  })

  it('filters members by the search query', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /load sample data/i }))
    await user.type(screen.getByLabelText(/filter members/i), 'grace')

    expect(screen.getByText('Grace Hopper')).toBeInTheDocument()
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
  })
})
