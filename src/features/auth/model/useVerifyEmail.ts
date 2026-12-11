import { useMutation } from '@tanstack/react-query'
import { verifyEmail } from '../api/authApi'
import { useStartSession } from './useStartSession'

export const useVerifyEmail = () => {
  const startSession = useStartSession()
  return useMutation({ mutationFn: verifyEmail, onSuccess: startSession })
}
