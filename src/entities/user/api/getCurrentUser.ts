import { ApiError, apiClient } from '@/shared/api'
import type { User } from '../model/types'

/** Resolves to null when nobody is signed in. */
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    return await apiClient.get<User>('/auth/me')
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null
    throw error
  }
}
