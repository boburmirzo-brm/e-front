import { useMutation } from '@tanstack/react-query'
import { login } from '../api/authApi'
import { useStartSession } from './useStartSession'

export const useLogin = () => {
  const startSession = useStartSession()
  return useMutation({ mutationFn: login, onSuccess: startSession })
}
