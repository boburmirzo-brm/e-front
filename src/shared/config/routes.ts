export const routes = {
  shop: '/',
  login: '/login',
  register: '/register',
  verifyEmail: '/verify-email',
  myProducts: '/my-products',
  newProduct: '/my-products/new',
  product: (id: string) => `/products/${id}`,
  editProduct: (id: string) => `/my-products/${id}/edit`,
}
