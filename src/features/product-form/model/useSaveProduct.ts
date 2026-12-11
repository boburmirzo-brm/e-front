import { useMutation, useQueryClient } from '@tanstack/react-query'
import { productKeys } from '@/entities/product'
import { saveProduct } from '../api/saveProduct'
import type { ProductFormValues } from './schema'

export const useSaveProduct = (id?: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (values: ProductFormValues) => saveProduct(values, id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: productKeys.all }),
  })
}
