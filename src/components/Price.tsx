import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

export function Price({
  price,
  oldPrice,
  className,
  priceClassName,
}: {
  price: number
  oldPrice?: number
  className?: string
  priceClassName?: string
}) {
  return (
    <span className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-0.5', className)}>
      <span className={cn('font-semibold tracking-tight', priceClassName)}>{formatPrice(price)}</span>
      {oldPrice && (
        <span className="text-xs font-medium text-muted-foreground line-through">
          {formatPrice(oldPrice)}
        </span>
      )}
    </span>
  )
}
