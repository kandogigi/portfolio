'use server'

import { validateContact, type ContactErrors, type ContactValues } from '@/lib/contact-validation'

export interface ContactState {
  status: 'idle' | 'success' | 'error'
  errors: ContactErrors
  values: ContactValues
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values: ContactValues = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  }

  // Honeypot field: real visitors never fill it in.
  if (String(formData.get('company') ?? '')) {
    return { status: 'success', errors: {}, values: { name: '', email: '', message: '' } }
  }

  const errors = validateContact(values)
  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, values }
  }

  // Connect an email service (e.g. Resend) here to deliver the message.

  return { status: 'success', errors: {}, values: { name: '', email: '', message: '' } }
}
