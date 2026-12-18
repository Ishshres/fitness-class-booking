export interface LoginErrors {
  email?: string
  password?: string
}

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {}

   if (email.trim() === '') {
    errors.email = 'Enter your email address.'
  } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.'
  }

  if (password === '') {
    errors.password = 'Enter your password.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.'
  }
  return errors
}