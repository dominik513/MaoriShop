import * as React from 'react'
import type { Product, ProductColor } from '@/data/products'

export const FREE_SHIPPING_THRESHOLD = 10_000
export const DELIVERY_FEE = 490

export type CartLine = {
  key: string
  productId: number
  slug: string
  name: string
  type: string
  image: string
  price: number
  color: string
  size: string
  quantity: number
}

type AddPayload = {
  product: Product
  color: ProductColor
  size: string
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  addItem: (payload: AddPayload) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clear: () => void
}

const CartContext = React.createContext<CartContextValue | null>(null)
const STORAGE_KEY = 'maori-cart-v1'

function readStoredCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (line): line is CartLine =>
        !!line &&
        typeof line === 'object' &&
        'key' in line &&
        'price' in line &&
        'quantity' in line,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>(readStoredCart)

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage can be unavailable in private mode; the cart still works for this session.
    }
  }, [lines])

  const addItem = React.useCallback(({ product, color, size, quantity }: AddPayload) => {
    const key = `${product.id}:${color.name}:${size}`
    setLines((current) => {
      const existing = current.find((line) => line.key === key)
      if (existing) {
        return current.map((line) =>
          line.key === key
            ? { ...line, quantity: Math.min(99, line.quantity + quantity) }
            : line,
        )
      }
      return [
        ...current,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          type: product.type,
          image: product.images[color.image] ?? product.images[0],
          price: product.price,
          color: color.name,
          size,
          quantity,
        },
      ]
    })
  }, [])

  const removeItem = React.useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key))
  }, [])

  const updateQuantity = React.useCallback((key: string, quantity: number) => {
    setLines((current) =>
      current.map((line) =>
        line.key === key
          ? { ...line, quantity: Math.max(1, Math.min(99, quantity)) }
          : line,
      ),
    )
  }, [])

  const clear = React.useCallback(() => setLines([]), [])

  const value = React.useMemo<CartContextValue>(() => {
    const count = lines.reduce((total, line) => total + line.quantity, 0)
    const subtotal = lines.reduce((total, line) => total + line.price * line.quantity, 0)
    return { lines, count, subtotal, addItem, removeItem, updateQuantity, clear }
  }, [lines, addItem, removeItem, updateQuantity, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = React.useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
