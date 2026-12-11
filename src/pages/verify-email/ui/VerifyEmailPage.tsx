import { Navigate, useLocation, useNavigate } from 'react-router'
import { VerifyEmailForm } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { FormCard } from '@/shared/ui/form-card'

export const VerifyEmailPage = () => {
  const navigate = useNavigate()
  const { state } = useLocation() as { state: { email?: string } | null }

  if (!state?.email) return <Navigate to={routes.login} replace />

  return (
    <FormCard
      title="Emailni tasdiqlang"
      description={`${state.email} manziliga 6 xonali kod yubordik. Kod 10 daqiqa amal qiladi.`}
    >
      <VerifyEmailForm
        email={state.email}
        onSuccess={() => navigate(routes.myProducts, { replace: true })}
      />
    </FormCard>
  )
}
