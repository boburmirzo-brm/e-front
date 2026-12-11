import { useMutation, useQueryClient } from '@tanstack/react-query'
import { productKeys } from '@/entities/product'
import { deleteProduct } from '../api/deleteProduct'

export const useDeleteProduct = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: (_result, id) => {
      queryClient.removeQueries({ queryKey: productKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: productKeys.all })
    },
  })
}
