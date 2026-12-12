import { Link, useNavigate } from 'react-router-dom'
import { Plus, Star } from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Price } from '@/components/Price'
import type { Product } from '@/data/products'
import { sizeLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCart } from '@/store/cart'

const badgeLabels: Record<NonNullable<Product['badge']>, string> = {
  sale: 'Sale',
  new: 'Новинка',
  hit: 'Бестселлер',
}

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { addItem } = useCart()
  const navigate = useNavigate()
  const cover = product.images[0]
  const second = product.images[1]
  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0]
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null

  const quickAdd = () => {
    const chosenColor = product.colors[0]
    addItem({ product, color: chosenColor, size: defaultSize, quantity: 1 })
    toast.success('Добавлено в корзину', {
      description: `${product.name} · ${chosenColor.name} · ${sizeLabel(defaultSize)}`,
      action: { label: 'Открыть', onClick: () => navigate('/cart') },
    })
  }

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#f3f3f3]">
        <Link
          to={`/product/${product.slug}`}
          className="absolute inset-0 z-10"
          aria-label={`${product.name} — ${product.price} ₽`}
        >
          <img
            src={cover}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          {second && (
            <img
              src={second}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-col items-start gap-1.5">
          {product.badge && (
            <Badge variant={product.badge === 'new' ? 'new' : 'sale'}>
              {badgeLabels[product.badge]}
            </Badge>
          )}
          {discount && (
            <Badge variant="outline" className="bg-white/90">
              −{discount}%
            </Badge>
          )}
        </div>

        <div className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 text-[11px] font-semibold backdrop-blur">
          <Star className="size-3 fill-primary text-primary" />
          {product.rating.toFixed(1)}
        </div>

        <button
          type="button"
          onClick={quickAdd}
          aria-label={`Добавить ${product.name} в корзину`}
          className="absolute right-3 bottom-3 z-20 flex size-10 translate-y-1 items-center justify-center rounded-full border border-white/70 bg-white/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
            {product.type}
          </p>
          <div className="flex -space-x-1 pt-0.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="size-3 rounded-full border border-white ring-1 ring-black/5"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="flex size-3 items-center justify-center rounded-full border border-white bg-secondary text-[6px] font-bold ring-1 ring-black/5">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        </div>

        <h2 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-tight">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-primary">
            {product.name}
          </Link>
        </h2>

        <Price
          price={product.price}
          oldPrice={product.oldPrice}
          className="mt-auto pt-2.5"
          priceClassName="text-[15px]"
        />
      </div>
    </article>
  )
}
