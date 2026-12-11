import { LogOutIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/shared/ui/button'
import { useLogout } from '../model/useLogout'

export const LogoutButton = () => {
  const logout = useLogout()

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Chiqish"
      title="Chiqish"
      disabled={logout.isPending}
      onClick={() => logout.mutate(undefined, { onError: (error) => toast.error(error.message) })}
    >
      <LogOutIcon />
    </Button>
  )
}
