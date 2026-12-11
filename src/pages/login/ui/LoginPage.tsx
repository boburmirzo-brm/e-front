import { Link, useLocation, useNavigate } from 'react-router'
import { LoginForm } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { FormCard } from '@/shared/ui/form-card'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { state } = useLocation() as { state: { from?: string } | null }

  return (
    <FormCard
      title="Kirish"
      description={
        <>
          Hisobingiz yo'qmi?{' '}
          <Link to={routes.register} className="text-foreground underline underline-offset-4">
            Ro'yxatdan o'ting
          </Link>
        </>
      }
    >
      <LoginForm
        onSuccess={() => navigate(state?.from ?? routes.shop, { replace: true })}
        onUnverified={(email) => navigate(routes.verifyEmail, { state: { email } })}
      />
    </FormCard>
  )
}
