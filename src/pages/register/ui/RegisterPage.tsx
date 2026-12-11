import { Link, useNavigate } from 'react-router'
import { RegisterForm } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { FormCard } from '@/shared/ui/form-card'

export const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <FormCard
      title="Ro'yxatdan o'tish"
      description={
        <>
          Hisobingiz bormi?{' '}
          <Link to={routes.login} className="text-foreground underline underline-offset-4">
            Kiring
          </Link>
        </>
      }
    >
      <RegisterForm onSuccess={(email) => navigate(routes.verifyEmail, { state: { email } })} />
    </FormCard>
  )
}
