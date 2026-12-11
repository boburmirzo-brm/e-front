import type { ReactNode } from 'react'
import { type Product, ProductCard, type ProductScope, useProducts } from '@/entities/product'
import { Button } from '@/shared/ui/button'
import { PageMessage } from '@/shared/ui/page-message'
import { Skeleton } from '@/shared/ui/skeleton'
import { Spinner } from '@/shared/ui/spinner'

const GRID = 'grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4'

interface ProductListProps {
  scope: ProductScope
  empty: ReactNode
  renderActions?: (product: Product) => ReactNode
}

export const ProductList = ({ scope, empty, renderActions }: ProductListProps) => {
  const { data, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useProducts(scope)

  if (!data) {
    return error ? (
      <PageMessage title="Mahsulotlarni yuklab bo'lmadi" description={error.message}>
        <Button variant="outline" onClick={() => refetch()}>
          Qayta urinish
        </Button>
      </PageMessage>
    ) : (
      <div className={GRID} aria-busy="true" aria-label="Yuklanmoqda">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="aspect-3/4 rounded-xl" />
        ))}
      </div>
    )
  }

  if (data.length === 0) return empty

  return (
    <div className="flex flex-col items-center gap-8">
      <ul className={`${GRID} w-full`}>
        {data.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} actions={renderActions?.(product)} />
          </li>
        ))}
      </ul>
      {hasNextPage && (
        <Button variant="outline" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage && <Spinner />}
          Yana ko'rsatish
        </Button>
      )}
    </div>
  )
}
