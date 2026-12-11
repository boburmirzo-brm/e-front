import { PlusIcon, ShoppingBagIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useCurrentUser } from '@/entities/user'
import { LogoutButton } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { Button } from '@/shared/ui/button'

export const Header = () => {
  const { data: user, isPending } = useCurrentUser()

  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
        <Link to={routes.shop} className="flex items-center gap-2 font-semibold">
          <ShoppingBagIcon className="size-5" />
          <span className={user ? 'max-sm:sr-only' : undefined}>Mini Shop.</span>
        </Link>
        {!isPending && (
          <nav className="flex items-center gap-1 sm:gap-2">
            {user ? (
              <>
                <span className="max-w-48 truncate text-sm text-muted-foreground max-md:hidden">
                  {user.email}
                </span>
                <Button variant="ghost" asChild>
                  <Link to={routes.myProducts}>Mahsulotlarim</Link>
                </Button>
                <Button asChild>
                  <Link to={routes.newProduct}>
                    <PlusIcon />
                    Qo'shish
                  </Link>
                </Button>
                <LogoutButton />
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link to={routes.login}>Kirish</Link>
                </Button>
                <Button asChild>
                  <Link to={routes.register}>Ro'yxatdan o'tish</Link>
                </Button>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
