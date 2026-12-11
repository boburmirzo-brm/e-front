import { PencilIcon } from 'lucide-react'
import { Link } from 'react-router'
import { DeleteProductButton } from '@/features/delete-product'
import { routes } from '@/shared/config/routes'
import { Button } from '@/shared/ui/button'
import { PageMessage } from '@/shared/ui/page-message'
import { ProductList } from '@/widgets/product-list'

export const MyProductsPage = () => (
  <>
    <h1 className="mb-6 text-2xl font-semibold">Mening mahsulotlarim</h1>
    <ProductList
      scope="mine"
      empty={
        <PageMessage title="Siz hali mahsulot qo'shmagansiz">
          <Button asChild>
            <Link to={routes.newProduct}>Mahsulot qo'shish</Link>
          </Button>
        </PageMessage>
      }
      renderActions={(product) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to={routes.editProduct(product.id)}>
              <PencilIcon />
              Tahrirlash
            </Link>
          </Button>
          <DeleteProductButton product={product} />
        </div>
      )}
    />
  </>
)
