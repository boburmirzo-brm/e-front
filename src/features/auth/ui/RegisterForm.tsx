import { useRegister } from '../model/useRegister'
import { CredentialsForm } from './CredentialsForm'

interface RegisterFormProps {
  onSuccess: (email: string) => void
}

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const register = useRegister()

  return (
    <CredentialsForm
      submitLabel="Ro'yxatdan o'tish"
      passwordAutoComplete="new-password"
      isPending={register.isPending}
      error={register.error?.message}
      onSubmit={(credentials) =>
        register.mutate(credentials, { onSuccess: () => onSuccess(credentials.email) })
      }
    />
  )
}
