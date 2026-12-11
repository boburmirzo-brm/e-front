import { useParams } from 'react-router'
import { useProduct } from '@/entities/product'
import { formatPrice } from '@/shared/lib/formatPrice'
import { PageMessage } from '@/shared/ui/page-message'
import { Skeleton } from '@/shared/ui/skeleton'

export const ProductPage = () => {
  const { id = '' } = useParams()
  const { data: product, error } = useProduct(id)

  if (!product && error) {
    return <PageMessage title="Mahsulotni ochib bo'lmadi" description={error.message} />
  }

  return (
    <article className="grid gap-8 md:grid-cols-2">
      {product ? (
        <>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="aspect-square w-full rounded-xl bg-muted object-cover"
          />
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold wrap-anywhere">{product.name}</h1>
            <p className="text-xl font-semibold">{formatPrice(product.price)}</p>
            <p className="whitespace-pre-line text-muted-foreground wrap-anywhere">
              {product.description}
            </p>
          </div>
        </>
      ) : (
        <>
          <Skeleton className="aspect-square w-full rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
        </>
      )}
    </article>
  )
}
