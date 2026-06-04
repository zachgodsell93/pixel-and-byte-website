'use client'

import { useId, useState } from 'react'

import { Button } from '@/components/Button'

function Field({
  label,
  multiline = false,
  ...props
}: (
  | React.ComponentPropsWithoutRef<'input'>
  | React.ComponentPropsWithoutRef<'textarea'>
) & {
  label: string
  multiline?: boolean
}) {
  const id = useId()
  const className =
    'mt-2 w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#aaa39a] focus:border-[#2f6f5e] focus:ring-4 focus:ring-[#2f6f5e]/10'

  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-normal text-[#8a847a]"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={5}
          className={className}
          {...(props as React.ComponentPropsWithoutRef<'textarea'>)}
        />
      ) : (
        <input
          id={id}
          className={className}
          {...(props as React.ComponentPropsWithoutRef<'input'>)}
        />
      )}
    </div>
  )
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setFormStatus({ type: null, message: '' })

    const formData = new FormData(event.currentTarget)
    const formValues = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formValues),
      })

      const result = await response.json()

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message: 'Thanks. Your message has been sent.',
        })
        event.currentTarget.reset()
      } else {
        setFormStatus({
          type: 'error',
          message: result.error || 'Could not send the message. Try again.',
        })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setFormStatus({
        type: 'error',
        message: 'Something went wrong. Try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-black/10 bg-white p-6 shadow-xl shadow-black/5 sm:p-8"
    >
      <h2 className="text-2xl font-medium tracking-normal text-[#171717]">
        Send a message
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#686864]">
        Tell us where your team loses time. We&apos;ll reply with an honest take
        on whether AI can help and what it would take to build.
      </p>

      {formStatus.type && (
        <div
          className={
            formStatus.type === 'success'
              ? 'mt-6 rounded-lg border border-[#2f6f5e]/20 bg-[#2f6f5e]/10 p-4 text-sm font-medium text-[#2f6f5e]'
              : 'mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700'
          }
        >
          {formStatus.message}
        </div>
      )}

      <div className="mt-8 grid gap-5">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          required
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company" name="company" autoComplete="organization" />
          <Field label="Phone" type="tel" name="phone" autoComplete="tel" />
        </div>
        <Field
          label="What are you trying to solve?"
          name="message"
          required
          multiline
        />
      </div>

      <Button type="submit" className="mt-8 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send message'}
      </Button>

      <p className="mt-4 text-xs leading-5 text-[#8a847a]">
        No sales pressure. Just a straight conversation about what&apos;s
        possible.
      </p>
    </form>
  )
}
