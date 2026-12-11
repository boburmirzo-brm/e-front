import type { ProductScope } from './types'

export const productKeys = {
  all: ['products'] as const,
  list: (scope: ProductScope) => ['products', 'list', scope] as const,
  detail: (id: string) => ['products', 'detail', id] as const,
}
