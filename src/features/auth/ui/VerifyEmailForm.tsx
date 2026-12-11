import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/shared/ui/button'
import { FieldError, FieldGroup } from '@/shared/ui/field'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { type CodeForm, codeSchema } from '../model/schemas'
import { useResendCode } from '../model/useResendCode'
import { useVerifyEmail } from '../model/useVerifyEmail'

interface VerifyEmailFormProps {
  email: string
  onSuccess: () => void
}

export const VerifyEmailForm = ({ email, onSuccess }: VerifyEmailFormProps) => {
  const verify = useVerifyEmail()
  const resend = useResendCode(email)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CodeForm>({ resolver: zodResolver(codeSchema), defaultValues: { code: '' } })

  const handleResend = () =>
    resend.mutate(undefined, {
      onSuccess: () => toast.success('Yangi kod yuborildi'),
      onError: (error) => toast.error(error.message),
    })

  return (
    <form
      onSubmit={handleSubmit(({ code }) => verify.mutate({ email, code }, { onSuccess }))}
      noValidate
    >
      <FieldGroup>
        <TextField
          id="code"
          label="Tasdiqlash kodi"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="000000"
          autoFocus
          error={errors.code?.message}
          {...register('code')}
        />
        <FieldError>{verify.error?.message}</FieldError>
        <SubmitButton isPending={verify.isPending}>Tasdiqlash</SubmitButton>
        <Button
          type="button"
          variant="ghost"
          disabled={resend.secondsLeft > 0 || resend.isPending}
          onClick={handleResend}
        >
          {resend.secondsLeft > 0
            ? `Kodni qayta yuborish (${resend.secondsLeft} s)`
            : 'Kodni qayta yuborish'}
        </Button>
      </FieldGroup>
    </form>
  )
}
