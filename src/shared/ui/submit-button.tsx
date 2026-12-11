import type { ReactNode } from 'react'
import { Button } from '@/shared/ui/button'
import { Spinner } from '@/shared/ui/spinner'

interface SubmitButtonProps {
  isPending: boolean
  children: ReactNode
}

export const SubmitButton = ({ isPending, children }: SubmitButtonProps) => (
  <Button type="submit" size="lg" disabled={isPending}>
    {isPending && <Spinner />}
    {children}
  </Button>
)
