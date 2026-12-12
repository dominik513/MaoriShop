import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import { toast } from 'sonner'

import { ProductCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { categories, popularProducts } from '@/data/products'

const marqueeItems = [
  'Новая коллекция',
  'Натуральные ткани',
  'Спокойные силуэты',
  'Сделано с вниманием',
  'Бесплатная доставка от 10 000 ₽',
]

const benefits = [
  {
    icon: Truck,
    title: 'Доставка 1–3 дня',
    text: 'По Москве и всей России',
  },
  {
    icon: RotateCcw,
    title: '14 дней на возврат',
    text: 'Без лишних вопросов',
  },
  {
    icon: ShieldCheck,
    title: 'Безопасная оплата',
    text: 'Картой онлайн или при получении',
  },
  {
    icon: Sparkles,
    title: 'Честные составы',
    text: 'Натуральные ткани и мягкий трикотаж',
  },
]

export function HomePage() {
  const [email, setEmail] = useState('')

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault()
    toast.success('Спасибо, вы с нами', {
      description: 'Мы пришлём письмо, когда выйдет новая коллекция.',
    })
    setEmail('')
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#fdf8fa]">
        <div className="pointer-events-none absolute -top-40 -right-24 size-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,68,114,0.13),transparent_65%)]" />
        <div className="pointer-events-none absolute -bottom-56 -left-24 size-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,68,114,0.08),transparent_68%)]" />

        <div className="container-page relative grid items-center gap-12 py-12 md:py-16 lg:min-h-[calc(100svh-108px)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <Badge variant="blush" className="px-3.5 py-1.5">
              <span className="size-1.5 rounded-full bg-primary" />
              Коллекция Essentials · 2026
            </Badge>

            <h1 className="mt-6 font-display text-[clamp(5.2rem,15vw,10.5rem)] leading-[0.78] font-medium tracking-[-0.045em] text-foreground">
              Maori
              <span className="text-primary">.</span>
            </h1>

            <div className="mt-7 max-w-lg">
              <p className="font-display text-[clamp(1.6rem,3.4vw,2.35rem)] leading-[1.08] tracking-tight text-foreground">
                Одежда, в которой вы&nbsp;собой.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Спокойные силуэты и натуральные ткани. Вещи, которые не спорят с вами,
                а становятся продолжением.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link to="/catalog">
                  В каталог
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/catalog?badge=new">
                  Смотреть новинки
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/70 pt-5 text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
              <span>18 моделей</span>
              <span className="size-1 rounded-full bg-primary/50" />
              <span>4 категории</span>
              <span className="size-1 rounded-full bg-primary/50" />
              <span>Доставка от 10 000 ₽ бесплатно</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-3 -rotate-2 rounded-[3rem] bg-gradient-to-br from-blush to-white ring-1 ring-primary/10" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#f3f3f3] shadow-[0_35px_80px_-45px_rgba(90,40,60,0.4)]">
              <img
                src="/images/products/hoodie/1.jpg"
                alt="Худи Soft в оттенке терракота"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/15 to-transparent" />
            </div>

            <Link
              to="/product/soft-hoodie"
              className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3 pr-5 shadow-xl backdrop-blur transition-transform hover:-translate-y-0.5 sm:-left-8"
            >
              <img
                src="/images/products/hoodie/1.jpg"
                alt=""
                className="size-12 rounded-xl object-cover"
              />
              <div>
                <p className="text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
                  Бестселлер
                </p>
                <p className="text-sm font-semibold">Худи Soft</p>
                <p className="text-xs text-muted-foreground">8 990 ₽</p>
              </div>
              <span className="ml-2 flex size-8 items-center justify-center rounded-full bg-secondary">
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>

            <div className="animate-float-soft absolute -top-3 right-3 flex size-24 rotate-12 flex-col items-center justify-center rounded-full bg-primary text-center text-primary-foreground shadow-lg sm:-right-6 sm:size-28">
              <span className="text-[9px] font-bold tracking-[0.16em] uppercase">New</span>
              <span className="font-display text-xl leading-none sm:text-2xl">season</span>
              <span className="mt-1 text-[8px] tracking-[0.18em] uppercase">2026</span>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border/60 bg-foreground py-3.5 text-background">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-6 pr-6 text-[11px] font-semibold tracking-[0.2em] uppercase"
                >
                  {item}
                  <span className="font-display text-lg leading-none text-primary">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="delivery" className="scroll-mt-24 border-b border-border/60 bg-white">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-3.5">
              <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-primary">
                <benefit.icon className="size-[18px]" />
              </div>
              <div>
                <p className="text-[13px] font-semibold leading-tight">{benefit.title}</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground">{benefit.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Выбор редакции</p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] tracking-tight">
                Популярные товары
              </h2>
            </div>
            <Link
              to="/catalog"
              className="group inline-flex items-center gap-2 border-b border-border pb-1 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              Весь каталог
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
            <div>
              <p className="eyebrow">Навигация</p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] tracking-tight">
                Категории
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Всё необходимое — от мягкого трикотажа до аксессуаров на каждый день.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/catalog?cat=${category.id}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#f3f3f3] md:rounded-[1.8rem]"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute top-4 left-4 flex size-8 items-center justify-center rounded-full border border-white/40 bg-white/15 font-display text-sm text-white backdrop-blur-md md:top-5 md:left-5">
                  0{index + 1}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-[1.7rem] leading-none text-white md:text-3xl">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 hidden text-[11px] text-white/75 sm:block">
                        {category.description}
                      </p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-primary">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-y border-border/60 bg-[#fcf8f9] py-16 md:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 mx-auto w-full max-w-[560px] lg:order-1">
            <div className="grid grid-cols-5 grid-rows-6 gap-3">
              <div className="col-span-3 row-span-6 overflow-hidden rounded-[2rem] bg-[#f3f3f3]">
                <img
                  src="/images/products/crewneck/1.jpg"
                  alt="Свитшот Crew в зелёном оттенке"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 row-span-3 overflow-hidden rounded-[1.5rem] bg-[#f3f3f3]">
                <img
                  src="/images/products/backpack/2.jpg"
                  alt="Рюкзак Front"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 row-span-3 flex flex-col justify-between rounded-[1.5rem] bg-primary p-5 text-primary-foreground">
                <span className="font-display text-5xl leading-none">18</span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.16em] uppercase">
                    моделей
                  </p>
                  <p className="mt-1 text-xs leading-snug">
                    продуманы до последней детали
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 max-w-xl lg:order-2">
            <p className="eyebrow">О бренде</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] tracking-tight">
              Меньше вещей.
              <br />
              <span className="italic text-primary">Больше смысла.</span>
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              Maori — это одежда без сезонной суеты. Мы создаём базовые вещи, которые легко
              сочетать между собой и приятно носить каждый день: мягкий трикотаж, честные
              материалы и посадка, в которой действительно удобно.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                'Ткани с сертификатом OEKO-TEX®',
                'Небольшие партии — без перепроизводства',
                'Посадка, проверенная на реальных людях',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex size-6 items-center justify-center rounded-full bg-blush text-primary">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Button variant="outline" className="mt-9" asChild>
              <Link to="/catalog">
                Познакомиться с коллекцией
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="newsletter" className="scroll-mt-24 py-16 md:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-blush px-6 py-12 md:rounded-[2.5rem] md:px-14 md:py-16">
            <div className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full border-[30px] border-white/30" />
            <div className="pointer-events-none absolute -right-10 -bottom-24 size-72 rounded-full bg-primary/10 blur-2xl" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
                  Рассылка
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[0.95] tracking-tight">
                  Письма без шума
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Рассказываем о новых коллекциях, тканях и вещах, которые остаются с вами.
                  Не чаще двух раз в месяц.
                </p>
              </div>

              <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Ваш e-mail"
                  aria-label="E-mail для подписки"
                  className="h-12 w-full rounded-full border-white/80 bg-white/80 px-5 backdrop-blur placeholder:text-muted-foreground/70 focus-visible:border-primary/40 sm:max-w-xs"
                />
                <Button type="submit" size="lg" className="shrink-0">
                  Подписаться
                  <ArrowRight className="size-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
