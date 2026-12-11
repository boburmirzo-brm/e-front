export interface Product {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  ownerId: string
  createdAt: string
}

export interface ProductPage {
  items: Product[]
  total: number
  page: number
  limit: number
}

export type ProductScope = 'all' | 'mine'
