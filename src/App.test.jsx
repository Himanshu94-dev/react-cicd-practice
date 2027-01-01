import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('React CI/CD Practice Dashboard', () => {
  it('renders the dashboard title', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /React CI\/CD Practice Dashboard/i,
      }),
    ).toBeInTheDocument()
  })

  it('shows deployment status', () => {
    render(<App />)

    expect(
      screen.getByText(/Application is running successfully!/i),
    ).toBeInTheDocument()
  })

  it('increments the counter when clicked', () => {
    render(<App />)

    const button = screen.getByRole('button', {
      name: /Increase Count/i,
    })

    fireEvent.click(button)

    expect(screen.getByText(/Current Count: 1/i)).toBeInTheDocument()
  })
})
