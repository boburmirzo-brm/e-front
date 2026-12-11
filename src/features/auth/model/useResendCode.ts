import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { resendCode } from '../api/authApi'

// Matches the cooldown on the backend.
const COOLDOWN_SECONDS = 60

export const useResendCode = (email: string) => {
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS)
  const isCoolingDown = secondsLeft > 0

  useEffect(() => {
    if (!isCoolingDown) return
    const timer = setInterval(() => setSecondsLeft((seconds) => seconds - 1), 1000)
    return () => clearInterval(timer)
  }, [isCoolingDown])

  const mutation = useMutation({
    mutationFn: () => resendCode(email),
    onSuccess: () => setSecondsLeft(COOLDOWN_SECONDS),
  })

  return { ...mutation, secondsLeft }
}
