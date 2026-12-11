import { Link } from 'react-router'
import { routes } from '@/shared/config/routes'
import { Button } from '@/shared/ui/button'
import { PageMessage } from '@/shared/ui/page-message'
import { ProductList } from '@/widgets/product-list'

export const ShopPage = () => (
  <>
    <h1 className="mb-6 text-2xl font-semibold">Mahsulotlar</h1>
    <ProductList
      scope="all"
      empty={
        <PageMessage title="Hozircha mahsulot yo'q" description="Birinchi bo'lib qo'shing.">
          <Button asChild>
            <Link to={routes.newProduct}>Mahsulot qo'shish</Link>
          </Button>
        </PageMessage>
      }
    />
  </>
)
