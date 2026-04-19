# Frontend Testing Challenge (Two Tracks)

This repository contains two small React screens with mocked async behavior.

## Setup

1. Install dependencies:
   * `npm install`
2. Run app locally to inspect behavior (optional):
   * `npm run dev`
3. Run test suite:
   * `npm run test`

---

## Candidate Tracks

### Track A - Login Screen

* Component: `src/Login.jsx`
* Test file scaffold: `src/Login.test.jsx`
* `src/Login.test.jsx` contains `test.todo(...)` placeholders.
* Candidate should replace each placeholder with implemented tests.

**Required scenarios:**

1. Renders the form
   * Login heading is visible
   * Email input is visible
   * Password input is visible
   * Submit button is visible
2. Submit button state
   * Disabled when fields are empty
   * Still disabled when only one field is filled
   * Enabled when both fields are filled
3. Submit flow
   * Button text changes to `Logging in...` after submit
   * Button is disabled while loading
   * `onLoginSuccess` is called after async completion

---

### Track B - Forgot Password Screen

* Component: `src/ForgotPassword.jsx`
* Test file scaffold: `src/ForgotPassword.test.jsx`
* `src/ForgotPassword.test.jsx` contains `test.todo(...)` placeholders.
* Candidate should replace each placeholder with implemented tests.

**Required scenarios:**

1. Renders the form
   * Forgot Password heading is visible
   * Email input is visible
   * Send button is visible
2. Submit button state
   * Disabled when email is empty
   * Enabled when email is provided
3. Submit flow
   * Button text changes to `Sending...` after submit
   * Button is disabled while loading
   * `onRequestSent` is called after async completion

---

## Expectations

* Prefer user-centric queries (`getByRole`, `getByLabelText`, etc.) when possible
* Keep tests deterministic and readable
* Keep changes focused and review-friendly
* Use clear naming and small, maintainable assertions

---

## My Changes

### What I implemented

**Track B — `ForgotPassword.jsx` (UX improvement)**

- Added real-time email format validation using a regex (`isValidEmail`)
- An inline hint message now appears below the input when the email is non-empty but malformed
- The submit button is disabled for both empty and invalid email formats (not just empty)
- Added `aria-invalid` and `aria-describedby` attributes for accessibility
- Created a scoped `ForgotPassword.css` file using the project's existing CSS variables

**Track B — `ForgotPassword.test.jsx` (tests)**

- Implemented the todo: `disables submit until a valid email is provided`
- Added a new test: `shows an inline validation hint for an invalid email format`

### Trade-offs I made

- The email validation goes slightly beyond the original spec (which only required the button to be disabled when the field is empty) — I extended it as part of the UX improvement task
- Used `role="status"` (not `role="alert"`) for the inline hint so screen readers announce it politely without interrupting the user
- Kept the regex simple — it covers common cases without over-engineering

### What I would improve with more time

- Implement the remaining `test.todo` cases for Track B (renders form, loading state + callback)
- Implement all three tests for Track A (`Login.test.jsx`)
- Add a debounce on the validation hint so it doesn't appear while the user is still typing
- Consider using a form validation library like React Hook Form for more robust handling

---

## Submission

* Push changes to your branch/repository
* Include a short note:
   * What you implemented
   * Trade-offs you made
   * What you would improve with more time
