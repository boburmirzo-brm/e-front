import type { User } from '@/entities/user'
import { apiClient } from '@/shared/api'
import type { Credentials } from '../model/schemas'

export const register = (credentials: Credentials) =>
  apiClient.post<void>('/auth/register', credentials)

export const login = (credentials: Credentials) => apiClient.post<User>('/auth/login', credentials)

export const verifyEmail = (data: { email: string; code: string }) =>
  apiClient.post<User>('/auth/verify-email', data)

export const resendCode = (email: string) => apiClient.post<void>('/auth/resend-code', { email })

export const logout = () => apiClient.post<void>('/auth/logout')
