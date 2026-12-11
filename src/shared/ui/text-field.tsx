import type { ComponentProps } from 'react'
import { Field, FieldError, FieldLabel } from '@/shared/ui/field'
import { Input } from '@/shared/ui/input'

interface TextFieldProps extends ComponentProps<typeof Input> {
  id: string
  label: string
  error?: string
}

/** Labelled input with its validation error. */
export const TextField = ({ id, label, error, ...inputProps }: TextFieldProps) => (
  <Field data-invalid={Boolean(error)}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Input
      id={id}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...inputProps}
    />
    <FieldError id={`${id}-error`}>{error}</FieldError>
  </Field>
)
