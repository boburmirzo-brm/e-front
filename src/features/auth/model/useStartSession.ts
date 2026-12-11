import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { productKeys } from '@/entities/product'
import { currentUserKey, type User } from '@/entities/user'

/** Puts the signed-in user in the cache and drops the previous user's list. */
export const useStartSession = () => {
  const queryClient = useQueryClient()
  return useCallback(
    (user: User) => {
      queryClient.removeQueries({ queryKey: productKeys.list('mine') })
      queryClient.setQueryData(currentUserKey, user)
    },
    [queryClient],
  )
}
