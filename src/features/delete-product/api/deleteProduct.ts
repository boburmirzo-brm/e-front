import { apiClient } from '@/shared/api'

export const deleteProduct = (id: string) => apiClient.delete(`/products/${id}`)
