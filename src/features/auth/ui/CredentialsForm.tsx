import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { FieldError, FieldGroup } from '@/shared/ui/field'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { type Credentials, credentialsSchema } from '../model/schemas'

interface CredentialsFormProps {
  submitLabel: string
  passwordAutoComplete: 'current-password' | 'new-password'
  isPending: boolean
  error?: string
  onSubmit: (credentials: Credentials) => void
}

export const CredentialsForm = ({
  submitLabel,
  passwordAutoComplete,
  isPending,
  error,
  onSubmit,
}: CredentialsFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(credentialsSchema),
    defaultValues: { email: '', password: '' },
  })

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(values))} noValidate>
      <FieldGroup>
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="siz@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          id="password"
          label="Parol"
          type="password"
          autoComplete={passwordAutoComplete}
          error={errors.password?.message}
          {...register('password')}
        />
        <FieldError>{error}</FieldError>
        <SubmitButton isPending={isPending}>{submitLabel}</SubmitButton>
      </FieldGroup>
    </form>
  )
}
