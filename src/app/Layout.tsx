import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from '@/widgets/header'

export const Layout = () => (
  <>
    <Header />
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Outlet />
    </main>
    <ScrollRestoration />
  </>
)
