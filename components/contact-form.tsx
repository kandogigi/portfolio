'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { submitContact, type ContactState } from '@/app/contact/actions'
import { validateContact, type ContactErrors, type ContactField } from '@/lib/contact-validation'
import { cn } from '@/lib/utils'

const initialState: ContactState = {
  status: 'idle',
  errors: {},
  values: { name: '', email: '', message: '' },
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState)
  const [clientErrors, setClientErrors] = useState<ContactErrors>({})
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
      setClientErrors({})
      setTouched({})
      successRef.current?.focus()
    } else if (state.status === 'error') {
      setClientErrors(state.errors)
    }
  }, [state])

  const readValues = () => {
    const data = new FormData(formRef.current ?? undefined)
    return {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }
  }

  const revalidate = (field: ContactField) => {
    if (!touched[field]) return
    const errs = validateContact(readValues())
    setClientErrors((prev) => ({ ...prev, [field]: errs[field] }))
  }

  const handleBlur = (field: ContactField) => {
    setTouched((t) => ({ ...t, [field]: true }))
    const errs = validateContact(readValues())
    setClientErrors((prev) => ({ ...prev, [field]: errs[field] }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const errs = validateContact(readValues())
    if (Object.keys(errs).length > 0) {
      e.preventDefault()
      setClientErrors(errs)
      setTouched({ name: true, email: true, message: true })
      const first = (['name', 'email', 'message'] as const).find((f) => errs[f])
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    }
  }

  if (state.status === 'success' && !pending) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-in fade-in zoom-in-95 flex flex-col items-center gap-5 rounded-2xl border border-success/30 bg-success/5 px-6 py-14 text-center outline-none"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold tracking-tight">შეტყობინება წარმატებით გაიგზავნა!</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            გმადლობ, რომ მომწერე. მალე გიპასუხებ.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg border border-input px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
        >
          ახალი შეტყობინების გაგზავნა
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5"
      aria-describedby="form-hint"
    >
      <p id="form-hint" className="text-sm text-muted-foreground">
        ყველა ველი სავალდებულოა.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="სახელი"
          error={clientErrors.name}
          input={
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="შენი სახელი"
              defaultValue={state.values.name}
              maxLength={80}
              onBlur={() => handleBlur('name')}
              onChange={() => revalidate('name')}
              aria-invalid={Boolean(clientErrors.name)}
              aria-describedby={clientErrors.name ? 'name-error' : undefined}
              className={inputClass(Boolean(clientErrors.name))}
            />
          }
        />
        <Field
          id="email"
          label="ელფოსტა"
          error={clientErrors.email}
          input={
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@example.com"
              defaultValue={state.values.email}
              maxLength={254}
              onBlur={() => handleBlur('email')}
              onChange={() => revalidate('email')}
              aria-invalid={Boolean(clientErrors.email)}
              aria-describedby={clientErrors.email ? 'email-error' : undefined}
              className={inputClass(Boolean(clientErrors.email))}
            />
          }
        />
      </div>

      <Field
        id="message"
        label="შეტყობინება"
        error={clientErrors.message}
        input={
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="მოგვიყევი შენი იდეის ან კითხვის შესახებ..."
            defaultValue={state.values.message}
            maxLength={2000}
            onBlur={() => handleBlur('message')}
            onChange={() => revalidate('message')}
            aria-invalid={Boolean(clientErrors.message)}
            aria-describedby={clientErrors.message ? 'message-error' : undefined}
            className={cn(inputClass(Boolean(clientErrors.message)), 'resize-y leading-relaxed')}
          />
        }
      />

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">კომპანია</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === 'error' && (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          გთხოვ, გაასწორო მონიშნული ველები და სცადო თავიდან.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-gradient-brand shadow-glow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70 sm:w-fit"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            იგზავნება...
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden />
            გაგზავნა
          </>
        )}
      </button>
    </form>
  )
}

function inputClass(invalid: boolean) {
  return cn(
    'w-full rounded-xl border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none focus:ring-2',
    invalid ? 'border-destructive focus:ring-destructive/30' : 'border-input focus:border-primary focus:ring-primary/25',
  )
}

function Field({ id, label, error, input }: { id: string; label: string; error?: string; input: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {input}
      {error && (
        <p id={`${id}-error`} className="animate-in fade-in slide-in-from-top-1 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
