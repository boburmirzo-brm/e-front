import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { Toaster } from '@/shared/ui/sonner'
import { queryClient } from './queryClient'
import { router } from './router'

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
    <Toaster theme="light" position="top-center" />
  </QueryClientProvider>
)
