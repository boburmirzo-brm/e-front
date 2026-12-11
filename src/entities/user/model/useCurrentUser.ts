import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from '../api/getCurrentUser'
import { currentUserKey } from './currentUserKey'

export const useCurrentUser = () =>
  useQuery({ queryKey: currentUserKey, queryFn: getCurrentUser, staleTime: Infinity })
