import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ForgotPassword from './ForgotPassword'

// ---------------------------------------------------------------------------
// Helper — always pass a fresh mock so tests are isolated
// ---------------------------------------------------------------------------
const renderComponent = (onRequestSent = jest.fn()) =>
  render(<ForgotPassword onRequestSent={onRequestSent} />)

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------
describe('ForgotPassword', () => {
  // 1. Renders the form -------------------------------------------------------
  test('renders heading, email input, and send reset link button', () => {
    renderComponent()

    expect(
      screen.getByRole('heading', { name: /forgot password/i })
    ).toBeInTheDocument()

    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /send reset link/i })
    ).toBeInTheDocument()
  })

  // 2. Submit button state ----------------------------------------------------
  test('disables submit when email is empty and enables it when email is provided', async () => {
    const user = userEvent.setup()
    renderComponent()

    const button = screen.getByRole('button', { name: /send reset link/i })
    const input  = screen.getByPlaceholderText(/email/i)

    // Empty → disabled
    expect(button).toBeDisabled()

    // Provided → enabled
    await user.type(input, 'user@example.com')
    expect(button).toBeEnabled()
  })

  // 3. Submit flow ------------------------------------------------------------
  test('shows loading state and calls onRequestSent after submit', async () => {
    const user          = userEvent.setup()
    const onRequestSent = jest.fn()
    renderComponent(onRequestSent)

    const button = screen.getByRole('button', { name: /send reset link/i })
    const input  = screen.getByPlaceholderText(/email/i)

    await user.type(input, 'user@example.com')
    await user.click(button)

    // Immediately after click: loading state
    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled()

    // After async resolves: callback called
    await waitFor(() => expect(onRequestSent).toHaveBeenCalledTimes(1))
  })
})
