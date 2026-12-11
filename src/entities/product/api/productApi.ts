import { apiClient } from '@/shared/api'
import type { Product, ProductPage, ProductScope } from '../model/types'

const PAGE_SIZE = 12

export const getProducts = (scope: ProductScope, page: number) =>
  apiClient.get<ProductPage>(
    `/products${scope === 'mine' ? '/mine' : ''}?page=${page}&limit=${PAGE_SIZE}`,
  )

export const getProduct = (id: string) =>
  apiClient.get<Product>(`/products/${encodeURIComponent(id)}`)
