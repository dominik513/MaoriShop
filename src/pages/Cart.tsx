import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  Trash2,
  Truck,
} from 'lucide-react'
import { toast } from 'sonner'

import { Price } from '@/components/Price'
import { QuantityStepper } from '@/components/QuantityStepper'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { formatPrice, pluralize, sizeLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import {
  DELIVERY_FEE,
  FREE_SHIPPING_THRESHOLD,
  useCart,
  type CartLine,
} from '@/store/cart'

type DeliveryMethod = 'courier' | 'pickup'

function CheckoutDialog({
  open,
  onOpenChange,
  lines,
  subtotal,
  deliveryMethod,
  setDeliveryMethod,
  onComplete,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  lines: CartLine[]
  subtotal: number
  deliveryMethod: DeliveryMethod
  setDeliveryMethod: (method: DeliveryMethod) => void
  onComplete: () => void
}) {
  const [success, setSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  const deliveryCost =
    deliveryMethod === 'pickup' || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal + deliveryCost

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setOrderNumber(`MA-${String(Math.floor(100000 + Math.random() * 899999))}`)
    setSuccess(true)
    onComplete()
  }

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next)
    if (!next) {
      window.setTimeout(() => setSuccess(false), 250)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
        {success ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-blush text-primary">
              <Check className="size-7" strokeWidth={2.5} />
            </div>
            <DialogTitle className="mt-6">Заказ оформлен</DialogTitle>
            <DialogDescription className="mt-2 max-w-sm">
              Номер заказа <span className="font-semibold text-foreground">{orderNumber}</span>.
              Мы отправим подтверждение на почту и свяжемся с вами в течение часа.
            </DialogDescription>
            <div className="mt-6 w-full rounded-2xl bg-secondary/70 p-4 text-left">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Truck className="size-4 text-primary" />
                Доставка {deliveryMethod === 'pickup' ? 'в пункт выдачи' : 'курьером'} — 1–3 дня
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <CreditCard className="size-4 text-primary" />
                Оплата при получении или онлайн
              </p>
            </div>
            <Button className="mt-6 w-full" asChild onClick={() => handleOpenChange(false)}>
              <Link to="/">Вернуться на главную</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <DialogHeader>
              <DialogTitle>Оформление заказа</DialogTitle>
              <DialogDescription>
                Заполните данные — и мы соберём ваш заказ. Это займёт не больше минуты.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="name">Имя и фамилия</Label>
                <Input id="name" name="name" required placeholder="Анна Смирнова" autoComplete="name" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Телефон</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+7 (999) 123-45-67"
                  autoComplete="tel"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">Город</Label>
                <Input id="city" name="city" required placeholder="Москва" autoComplete="address-level2" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Адрес</Label>
                <Input
                  id="address"
                  name="address"
                  required
                  placeholder="Улица, дом, квартира"
                  autoComplete="street-address"
                />
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">Доставка</p>
              <div className="mt-2.5 grid gap-2">
                {[
                  {
                    id: 'courier' as const,
                    title: 'Курьером до двери',
                    description:
                      subtotal >= FREE_SHIPPING_THRESHOLD
                        ? '1–3 дня · бесплатно'
                        : `1–3 дня · ${formatPrice(DELIVERY_FEE)}`,
                    icon: Truck,
                  },
                  {
                    id: 'pickup' as const,
                    title: 'В пункт выдачи',
                    description: '3–5 дней · бесплатно',
                    icon: MapPin,
                  },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-colors',
                      deliveryMethod === option.id
                        ? 'border-primary bg-accent/70'
                        : 'border-border hover:border-primary/30',
                    )}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={option.id}
                      checked={deliveryMethod === option.id}
                      onChange={() => setDeliveryMethod(option.id)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-full',
                        deliveryMethod === option.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-muted-foreground',
                      )}
                    >
                      <option.icon className="size-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">{option.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {option.description}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'flex size-4 items-center justify-center rounded-full border-2',
                        deliveryMethod === option.id ? 'border-primary' : 'border-border',
                      )}
                    >
                      {deliveryMethod === option.id && (
                        <span className="size-2 rounded-full bg-primary" />
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-2xl bg-[#fcfafa] p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {lines.reduce((count, line) => count + line.quantity, 0)}{' '}
                  {pluralize(
                    lines.reduce((count, line) => count + line.quantity, 0),
                    ['товар', 'товара', 'товаров'],
                  )}
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Доставка</span>
                <span>{deliveryCost === 0 ? 'Бесплатно' : formatPrice(deliveryCost)}</span>
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Итого</span>
                <span className="text-lg font-semibold">{formatPrice(total)}</span>
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-5 w-full">
              Подтвердить заказ
              <ArrowRight className="size-4" />
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-3.5" />
              Нажимая кнопку, вы соглашаетесь с условиями оферты
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function CartPage() {
  const { lines, count, subtotal, updateQuantity, removeItem, clear } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('courier')

  const deliveryCost =
    deliveryMethod === 'pickup' || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal + deliveryCost
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  const confirmOrder = () => {
    clear()
    toast.success('Заказ оформлен', {
      description: 'Спасибо! Мы уже собираем вашу посылку.',
    })
  }

  if (lines.length === 0) {
    return (
      <div className="container-page py-10 md:py-16">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Хлебные крошки">
          <Link to="/" className="transition-colors hover:text-primary">
            Главная
          </Link>
          <span>/</span>
          <span className="text-foreground">Корзина</span>
        </nav>

        <div className="mx-auto mt-12 flex max-w-lg flex-col items-center rounded-[2rem] border border-border/80 bg-[#fcfafa] px-6 py-16 text-center md:py-20">
          <div className="flex size-16 items-center justify-center rounded-full bg-blush text-primary">
            <ShoppingBag className="size-7" />
          </div>
          <h1 className="mt-6 font-display text-4xl tracking-tight md:text-5xl">Корзина пуста</h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Пока здесь тихо. Найдите что-то своё в каталоге — и мы всё аккуратно упакуем.
          </p>
          <Button size="lg" className="mt-7" asChild>
            <Link to="/catalog">
              Перейти в каталог
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container-page pt-8 pb-20 md:pt-10 md:pb-24">
      <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Хлебные крошки">
        <Link to="/" className="transition-colors hover:text-primary">
          Главная
        </Link>
        <span>/</span>
        <span className="text-foreground">Корзина</span>
      </nav>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Почти ваше</p>
          <h1 className="mt-2 font-display text-[clamp(3rem,6vw,4.8rem)] leading-none tracking-tight">
            Корзина
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {count} {pluralize(count, ['товар', 'товара', 'товаров'])}
        </p>
      </div>

      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-white">
          <div className="flex items-center justify-between border-b border-border/70 px-5 py-4 sm:px-6">
            <p className="text-sm font-semibold">Ваши вещи</p>
            <button
              type="button"
              onClick={clear}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
            >
              Очистить корзину
            </button>
          </div>

          <div className="divide-y divide-border/70">
            {lines.map((line) => (
              <div key={line.key} className="flex gap-4 p-4 sm:gap-5 sm:p-6">
                <Link
                  to={`/product/${line.slug}`}
                  className="aspect-[4/5] w-[86px] shrink-0 overflow-hidden rounded-xl bg-[#f3f3f3] sm:w-[110px]"
                >
                  <img
                    src={line.image}
                    alt={line.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                        {line.type}
                      </p>
                      <Link
                        to={`/product/${line.slug}`}
                        className="mt-1 block truncate text-sm font-semibold transition-colors hover:text-primary sm:text-[15px]"
                      >
                        {line.name}
                      </Link>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {line.color} · {sizeLabel(line.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.key)}
                      aria-label={`Удалить ${line.name}`}
                      className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(quantity) => updateQuantity(line.key, quantity)}
                      compact
                    />
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatPrice(line.price * line.quantity)}</p>
                      {line.quantity > 1 && (
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {formatPrice(line.price)} за шт.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border/70 px-5 py-4 sm:px-6">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" />
              Продолжить покупки
            </Link>
          </div>
        </div>

        <Card className="lg:sticky lg:top-[92px]">
          <CardHeader>
            <CardTitle className="font-display text-2xl font-medium">Ваш заказ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl bg-blush/70 p-4">
              {remaining > 0 ? (
                <p className="text-xs font-medium text-foreground">
                  До бесплатной доставки — {formatPrice(remaining)}
                </p>
              ) : (
                <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
                  <Check className="size-3.5" />
                  Бесплатная доставка
                </p>
              )}
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Товары ({count})</span>
                <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Доставка</span>
                <span className="font-medium text-foreground">
                  {deliveryCost === 0 ? 'Бесплатно' : formatPrice(deliveryCost)}
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold">Итого</span>
              <Price
                price={total}
                className="justify-end"
                priceClassName="text-2xl font-semibold"
              />
            </div>

            <Button size="lg" className="w-full" onClick={() => setCheckoutOpen(true)}>
              Оформить заказ
              <ArrowRight className="size-4" />
            </Button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              Безопасная оплата и защита данных
            </div>

            <div className="flex items-center justify-center gap-3 rounded-2xl border border-border/70 py-3">
              <span className="text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
                Visa
              </span>
              <span className="size-1 rounded-full bg-border" />
              <span className="text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
                Mastercard
              </span>
              <span className="size-1 rounded-full bg-border" />
              <span className="text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
                МИР
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] leading-relaxed text-muted-foreground">
              <Badge variant="blush" className="shrink-0">
                14 дней
              </Badge>
              <span>На возврат и обмен без лишних вопросов</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        lines={lines}
        subtotal={subtotal}
        deliveryMethod={deliveryMethod}
        setDeliveryMethod={setDeliveryMethod}
        onComplete={confirmOrder}
      />
    </div>
  )
}
