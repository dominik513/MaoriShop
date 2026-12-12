import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { toast } from 'sonner'

import { Price } from '@/components/Price'
import { ProductCard } from '@/components/ProductCard'
import { QuantityStepper } from '@/components/QuantityStepper'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import {
  categoryById,
  productBySlug,
  products,
  type Product,
  type ProductColor,
} from '@/data/products'
import { formatPrice, pluralize, sizeLabel } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCart } from '@/store/cart'
import { NotFoundPage } from '@/pages/NotFound'

function SizeGuide({ product }: { product: Product }) {
  const isShoes = ['Кроссовки', 'Слайды'].includes(product.type)
  const isOneSize = product.sizes.length === 1 && product.sizes[0] === 'ONE SIZE'

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Таблица размеров</DialogTitle>
        <DialogDescription>
          Если сомневаетесь между двумя размерами, выбирайте больший — посадка должна быть свободной.
        </DialogDescription>
      </DialogHeader>

      {isOneSize ? (
        <div className="rounded-2xl bg-secondary px-5 py-8 text-center">
          <Ruler className="mx-auto size-6 text-primary" />
          <p className="mt-3 text-sm font-semibold">Единый размер</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Подходит большинству — размер регулируется фурнитурой или посадкой.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/70 text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Размер</th>
                {isShoes ? (
                  <>
                    <th className="px-4 py-3">Длина стопы</th>
                    <th className="px-4 py-3">EU</th>
                  </>
                ) : (
                  <>
                    <th className="px-4 py-3">Грудь</th>
                    <th className="px-4 py-3">Бёдра</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isShoes
                ? product.sizes.map((size) => (
                    <tr key={size}>
                      <td className="px-4 py-2.5 font-medium">{size}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{Number(size) - 32}–{Number(size) - 31.5} см</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{size}</td>
                    </tr>
                  ))
                : product.sizes.map((size, index) => (
                    <tr key={size}>
                      <td className="px-4 py-2.5 font-medium">{size}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{82 + index * 4}–{86 + index * 4} см</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{90 + index * 4}–{94 + index * 4} см</td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}
    </DialogContent>
  )
}

function ProductGallery({
  product,
  activeIndex,
  onSelect,
}: {
  product: Product
  activeIndex: number
  onSelect: (index: number) => void
}) {
  const next = () => onSelect((activeIndex + 1) % product.images.length)
  const prev = () => onSelect((activeIndex - 1 + product.images.length) % product.images.length)

  return (
    <div className="lg:sticky lg:top-[92px] min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#f3f3f3]">
        <img
          key={product.images[activeIndex]}
          src={product.images[activeIndex]}
          alt={`${product.name} — фото ${activeIndex + 1}`}
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute top-4 left-4 flex flex-col items-start gap-1.5">
          {product.badge && (
            <Badge variant={product.badge === 'new' ? 'new' : 'sale'}>
              {product.badge === 'new' ? 'Новинка' : product.badge === 'hit' ? 'Бестселлер' : 'Sale'}
            </Badge>
          )}
          {product.oldPrice && (
            <Badge variant="outline" className="bg-white/90">
              −{Math.round((1 - product.price / product.oldPrice) * 100)}%
            </Badge>
          )}
        </div>

        <div className="absolute inset-y-0 right-0 left-0 flex items-center justify-between px-3 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 max-lg:opacity-100">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={prev}
            aria-label="Предыдущее фото"
            className="border-white/60 bg-white/85 shadow-md backdrop-blur hover:bg-white"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={next}
            aria-label="Следующее фото"
            className="border-white/60 bg-white/85 shadow-md backdrop-blur hover:bg-white"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        <span className="absolute right-4 bottom-4 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold tabular-nums backdrop-blur">
          {activeIndex + 1} / {product.images.length}
        </span>
      </div>

      <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
        {product.images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Показать фото ${index + 1}`}
            aria-current={index === activeIndex}
            className={cn(
              'relative aspect-square w-[22%] min-w-[68px] shrink-0 overflow-hidden rounded-xl border-2 bg-[#f3f3f3] transition-all',
              index === activeIndex
                ? 'border-primary'
                : 'border-transparent opacity-70 hover:opacity-100',
            )}
          >
            <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  )
}

function ProductView({ product }: { product: Product }) {
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0])
  const [activeImage, setActiveImage] = useState(product.colors[0]?.image ?? 0)
  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0]
  const [selectedSize, setSelectedSize] = useState(defaultSize)
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const [sizeOpen, setSizeOpen] = useState(false)
  const [barVisible, setBarVisible] = useState(true)

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      setBarVisible(!entry.isIntersecting)
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const category = categoryById(product.category)

  const similar = useMemo(() => {
    const same = products.filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    const fill = products.filter(
      (item) => item.id !== product.id && item.category !== product.category,
    )
    return [...same, ...fill].slice(0, 4)
  }, [product])

  const selectColor = (color: ProductColor) => {
    setSelectedColor(color)
    setActiveImage(color.image)
  }

  const selectImage = (index: number) => {
    setActiveImage(index)
    const match = product.colors.find((color) => color.image === index)
    if (match) setSelectedColor(match)
  }

  const addToCart = () => {
    addItem({ product, color: selectedColor, size: selectedSize, quantity })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 2000)
    toast.success('Добавлено в корзину', {
      description: `${product.name} · ${selectedColor.name} · ${sizeLabel(selectedSize)} · ${quantity} шт.`,
      action: { label: 'Открыть', onClick: () => navigate('/cart') },
    })
  }

  return (
    <>
      <div className="container-page pt-8 pb-16 md:pt-10 md:pb-24">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-label="Хлебные крошки">
          <Link to="/" className="transition-colors hover:text-primary">
            Главная
          </Link>
          <ChevronRight className="size-3" />
          <Link to="/catalog" className="transition-colors hover:text-primary">
            Каталог
          </Link>
          <ChevronRight className="size-3" />
          <Link
            to={`/catalog?cat=${product.category}`}
            className="transition-colors hover:text-primary"
          >
            {category?.title}
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="group mt-6 grid grid-cols-1 gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
          <ProductGallery
            product={product}
            activeIndex={activeImage}
            onSelect={selectImage}
          />

          <div className="max-w-xl min-w-0 lg:py-2">
            <p className="text-[11px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
              {product.type} · {category?.title}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.8rem,5vw,4.4rem)] leading-[0.92] tracking-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star
                    key={index}
                    className={cn(
                      'size-3.5',
                      index < Math.round(product.rating)
                        ? 'fill-primary text-primary'
                        : 'fill-border text-border',
                    )}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">
                {product.reviews} {pluralize(product.reviews, ['отзыв', 'отзыва', 'отзывов'])}
              </span>
            </div>

            <Price
              price={product.price}
              oldPrice={product.oldPrice}
              className="mt-5"
              priceClassName="text-3xl font-semibold"
            />

            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <Separator className="my-7" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold">
                  Цвет: <span className="font-normal text-muted-foreground">{selectedColor.name}</span>
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => selectColor(color)}
                    aria-label={color.name}
                    aria-pressed={selectedColor.name === color.name}
                    title={color.name}
                    className={cn(
                      'relative flex size-9 items-center justify-center rounded-full border border-black/10 transition-all hover:scale-105',
                      selectedColor.name === color.name
                        ? 'ring-2 ring-primary ring-offset-2'
                        : 'ring-0',
                    )}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selectedColor.name === color.name && (
                      <Check
                        className={cn(
                          'size-3.5 drop-shadow',
                          ['Белый', 'Прозрачный', 'Бежевый'].includes(color.name)
                            ? 'text-foreground'
                            : 'text-white',
                        )}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold">Размер</p>
                <Dialog open={sizeOpen} onOpenChange={setSizeOpen}>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                    >
                      <Ruler className="size-3.5" />
                      Таблица размеров
                    </button>
                  </DialogTrigger>
                  <SizeGuide product={product} />
                </Dialog>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                    className={cn(
                      'min-w-12 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors',
                      selectedSize === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-white hover:border-primary/40 hover:bg-accent',
                    )}
                  >
                    {sizeLabel(size)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <QuantityStepper value={quantity} onChange={setQuantity} className="w-fit shrink-0" />
              <Button size="lg" className="h-12 flex-1" onClick={addToCart}>
                {justAdded ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
                {justAdded ? 'Добавлено' : 'Добавить в корзину'}
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: Truck, label: 'Доставка 1–3 дня' },
                { icon: RotateCcw, label: '14 дней на возврат' },
                { icon: ShieldCheck, label: 'Безопасная оплата' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-secondary/60 px-2 py-3"
                >
                  <item.icon className="size-4 text-primary" />
                  <span className="text-[10px] leading-tight font-medium text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <Accordion type="single" collapsible className="mt-7">
              <AccordionItem value="details">
                <AccordionTrigger>Состав и уход</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery">
                <AccordionTrigger>Доставка и возврат</AccordionTrigger>
                <AccordionContent>
                  <p>
                    Курьером по Москве — 1–2 дня, по России — 2–5 дней. Бесплатно при заказе
                    от 10 000 ₽. Возврат и обмен — в течение 14 дней с момента получения,
                    если вещь не была в носке и сохранила бирки.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="payment">
                <AccordionTrigger>Оплата</AccordionTrigger>
                <AccordionContent>
                  <p className="flex items-start gap-2.5">
                    <PackageCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    Принимаем карты Visa, Mastercard и МИР. Можно оплатить онлайн или при
                    получении — как удобнее.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      <section className="border-t border-border/60 bg-[#fcfafa] py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">С этим носят</p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-tight">
                Похожие товары
              </h2>
            </div>
            <Link
              to={`/catalog?cat=${product.category}`}
              className="border-b border-border pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              Смотреть всё
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {similar.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {barVisible && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-white/95 p-3 backdrop-blur lg:hidden">
          <div className="container-page flex items-center gap-3 px-0">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{product.name}</p>
              <p className="text-xs text-muted-foreground">{formatPrice(product.price)}</p>
            </div>
            <Button className="shrink-0" onClick={addToCart}>
              <ShoppingBag className="size-4" />
              В корзину
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

export function ProductPage() {
  const { slug } = useParams()
  const product = slug ? productBySlug(slug) : undefined

  if (!product) return <NotFoundPage />

  return <ProductView key={product.id} product={product} />
}
