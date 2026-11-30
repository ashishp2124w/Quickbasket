export interface Category {
  id: string
  name: string
  emoji: string
}

export interface Product {
  id: number
  name: string
  unit: string
  price: number
  mrp: number
  category: string
  emoji: string
  color: string
  tag: string
}

export const categories: Category[] = [
  // Your existing categories
]

export const products: Product[] = [
  // Your existing products
]