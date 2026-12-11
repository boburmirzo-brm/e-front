import { useQuery } from '@tanstack/react-query'
import { getProduct } from '../api/productApi'
import { productKeys } from './productKeys'

export const useProduct = (id: string) =>
  useQuery({ queryKey: productKeys.detail(id), queryFn: () => getProduct(id) })
