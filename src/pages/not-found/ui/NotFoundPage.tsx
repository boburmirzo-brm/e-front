import { Link } from 'react-router'
import { routes } from '@/shared/config/routes'
import { Button } from '@/shared/ui/button'
import { PageMessage } from '@/shared/ui/page-message'

export const NotFoundPage = () => (
  <PageMessage title="Sahifa topilmadi">
    <Button asChild>
      <Link to={routes.shop}>Bosh sahifa</Link>
    </Button>
  </PageMessage>
)
