import { ApiError } from '@/shared/api'
import type { Credentials } from '../model/schemas'
import { useLogin } from '../model/useLogin'
import { CredentialsForm } from './CredentialsForm'

interface LoginFormProps {
  onSuccess: () => void
  onUnverified: (email: string) => void
}

export const LoginForm = ({ onSuccess, onUnverified }: LoginFormProps) => {
  const login = useLogin()

  const handleSubmit = (credentials: Credentials) =>
    login.mutate(credentials, {
      onSuccess,
      onError: (error) => {
        if (error instanceof ApiError && error.code === 'EMAIL_NOT_VERIFIED') {
          onUnverified(credentials.email)
        }
      },
    })

  return (
    <CredentialsForm
      submitLabel="Kirish"
      passwordAutoComplete="current-password"
      isPending={login.isPending}
      error={login.error?.message}
      onSubmit={handleSubmit}
    />
  )
}
