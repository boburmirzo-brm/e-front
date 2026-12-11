import type { Product } from '@/entities/product'
import { apiClient } from '@/shared/api'
import type { ProductFormValues } from '../model/schema'

/** Creates a product, or updates the one with the given id. */
export const saveProduct = (values: ProductFormValues, id?: string) => {
  const body = new FormData()
  body.set('name', values.name)
  body.set('description', values.description)
  body.set('price', String(values.price))
  if (values.image) body.set('image', values.image)

  return id
    ? apiClient.patch<Product>(`/products/${id}`, body)
    : apiClient.post<Product>('/products', body)
}
