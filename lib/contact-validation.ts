export type ContactField = 'name' | 'email' | 'message'
export type ContactErrors = Partial<Record<ContactField, string>>
export interface ContactValues {
  name: string
  email: string
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'გთხოვ, შეიყვანო სახელი.'
  else if (name.length < 2) errors.name = 'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.'
  else if (name.length > 80) errors.name = 'სახელი არ უნდა აღემატებოდეს 80 სიმბოლოს.'

  if (!email) errors.email = 'გთხოვ, შეიყვანო ელფოსტა.'
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'ელფოსტის ფორმატი არასწორია.'

  if (!message) errors.message = 'გთხოვ, დაწერო შეტყობინება.'
  else if (message.length < 10) errors.message = 'შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.'
  else if (message.length > 2000) errors.message = 'შეტყობინება არ უნდა აღემატებოდეს 2000 სიმბოლოს.'

  return errors
}
