import { useInfiniteQuery } from '@tanstack/react-query'
import { getProducts } from '../api/productApi'
import { productKeys } from './productKeys'
import type { ProductScope } from './types'

export const useProducts = (scope: ProductScope) =>
  useInfiniteQuery({
    queryKey: productKeys.list(scope),
    queryFn: ({ pageParam }) => getProducts(scope, pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ page, limit, total }) => (page * limit < total ? page + 1 : undefined),
    select: ({ pages }) => pages.flatMap((page) => page.items),
  })
