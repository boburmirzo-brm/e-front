import { Navigate, Outlet, useLocation } from 'react-router'
import { useCurrentUser } from '@/entities/user'
import { routes } from '@/shared/config/routes'
import { PageMessage } from '@/shared/ui/page-message'

export const RequireAuth = () => {
  const { data: user, error } = useCurrentUser()
  const { pathname } = useLocation()

  if (user) return <Outlet />
  if (user === null) return <Navigate to={routes.login} state={{ from: pathname }} replace />
  return error && <PageMessage title="Sahifani ochib bo'lmadi" description={error.message} />
}
