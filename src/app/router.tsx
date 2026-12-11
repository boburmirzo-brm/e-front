import { createBrowserRouter } from 'react-router'
import { LoginPage } from '@/pages/login'
import { MyProductsPage } from '@/pages/my-products'
import { NotFoundPage } from '@/pages/not-found'
import { ProductPage } from '@/pages/product'
import { ProductCreatePage } from '@/pages/product-create'
import { ProductEditPage } from '@/pages/product-edit'
import { RegisterPage } from '@/pages/register'
import { ShopPage } from '@/pages/shop'
import { VerifyEmailPage } from '@/pages/verify-email'
import { routes } from '@/shared/config/routes'
import { Layout } from './Layout'
import { RequireAuth } from './RequireAuth'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: routes.shop, element: <ShopPage /> },
      { path: routes.product(':id'), element: <ProductPage /> },
      { path: routes.login, element: <LoginPage /> },
      { path: routes.register, element: <RegisterPage /> },
      { path: routes.verifyEmail, element: <VerifyEmailPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: routes.myProducts, element: <MyProductsPage /> },
          { path: routes.newProduct, element: <ProductCreatePage /> },
          { path: routes.editProduct(':id'), element: <ProductEditPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
