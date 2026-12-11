import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { routes } from '@/shared/config/routes'
import { formatPrice } from '@/shared/lib/formatPrice'
import { Card, CardContent, CardFooter } from '@/shared/ui/card'
import type { Product } from '../model/types'

interface ProductCardProps {
  product: Product
  actions?: ReactNode
}

export const ProductCard = ({ product, actions }: ProductCardProps) => (
  <Card className="h-full pt-0">
    <Link to={routes.product(product.id)} className="group flex flex-1 flex-col gap-3 outline-none">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardContent className="flex flex-1 flex-col gap-1">
        <h2 className="line-clamp-2 font-medium wrap-anywhere group-hover:underline group-focus-visible:underline">
          {product.name}
        </h2>
        <p className="line-clamp-2 text-muted-foreground wrap-anywhere">{product.description}</p>
        <p className="mt-auto pt-2 text-base font-semibold">{formatPrice(product.price)}</p>
      </CardContent>
    </Link>
    {actions && <CardFooter className="gap-2">{actions}</CardFooter>}
  </Card>
)
