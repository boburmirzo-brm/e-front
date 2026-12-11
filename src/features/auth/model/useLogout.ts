import { useMutation, useQueryClient } from '@tanstack/react-query'
import { productKeys } from '@/entities/product'
import { currentUserKey } from '@/entities/user'
import { logout } from '../api/authApi'

export const useLogout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(currentUserKey, null)
      queryClient.removeQueries({ queryKey: productKeys.list('mine') })
    },
  })
}
