import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Login from './Login'

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
const renderComponent = (onLoginSuccess = jest.fn()) =>
  render(<Login onLoginSuccess={onLoginSuccess} />)

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------
describe('Login', () => {
  // 1. Renders the form -------------------------------------------------------
  test('renders form fields and submit button', () => {
    renderComponent()

    expect(
      screen.getByRole('heading', { name: /login/i })
    ).toBeInTheDocument()

    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /submit/i })
    ).toBeInTheDocument()
  })

  // 2. Submit button state ----------------------------------------------------
  test('disables submit until both fields are filled', async () => {
    const user = userEvent.setup()
    renderComponent()

    const button   = screen.getByRole('button', { name: /submit/i })
    const email    = screen.getByPlaceholderText(/email/i)
    const password = screen.getByPlaceholderText(/password/i)

    // Both empty → disabled
    expect(button).toBeDisabled()

    // Only email → still disabled
    await user.type(email, 'user@example.com')
    expect(button).toBeDisabled()

    // Both filled → enabled
    await user.type(password, 'secret123')
    expect(button).toBeEnabled()
  })

  // 3. Submit flow ------------------------------------------------------------
  test('shows loading state and calls onLoginSuccess after submit', async () => {
    const user           = userEvent.setup()
    const onLoginSuccess = jest.fn()
    renderComponent(onLoginSuccess)

    const button   = screen.getByRole('button', { name: /submit/i })
    const email    = screen.getByPlaceholderText(/email/i)
    const password = screen.getByPlaceholderText(/password/i)

    await user.type(email, 'user@example.com')
    await user.type(password, 'secret123')
    await user.click(button)

    // Immediately after click: loading state
    expect(
      screen.getByRole('button', { name: /logging in/i })
    ).toBeDisabled()

    // After async resolves: callback called
    await waitFor(() => expect(onLoginSuccess).toHaveBeenCalledTimes(1))
  })
})
