import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { currentUserKey } from '@/entities/user'
import { ApiError } from '@/shared/api'

// A 401 means the session has ended: forget the user, and RequireAuth
// redirects to the login page.
const handleError = (error: Error) => {
  if (error instanceof ApiError && error.status === 401) {
    queryClient.setQueryData(currentUserKey, null)
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Retrying cannot fix a 4xx response.
      retry: (failureCount, error) =>
        failureCount < 2 && !(error instanceof ApiError && error.status >= 400 && error.status < 500),
    },
  },
})
