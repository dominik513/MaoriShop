
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, Send, ShoppingBag, Sparkles } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { categories } from '@/data/products'
import { pluralize } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCart } from '@/store/cart'

const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Каталог', to: '/catalog' },
  { label: 'О бренде', to: '/#about' },
]

function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Maori — на главную"
      className={cn(
        'inline-flex items-baseline font-display text-[2rem] leading-none tracking-tight',
        className,
      )}
    >
      MAORI<span className="text-primary">.</span>
    </Link>
  )
}

export function SiteHeader() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container-page flex h-9 items-center justify-center gap-5 text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-[11px]">
          <span className="flex items-center gap-2">
            <Sparkles className="size-3.5 opacity-80" />
            Бесплатная доставка от 10 000 ₽
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">14 дней на возврат</span>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur-xl transition-all duration-300',
          scrolled && 'shadow-sm',
        )}
      >
        <div
          className={cn(
            'container-page flex items-center justify-between gap-4 transition-all duration-300',
            scrolled ? 'h-[60px]' : 'h-[72px]',
          )}
        >
          <div className="flex items-center gap-4">
            <Logo
              className={cn(
                'transition-all duration-300',
                scrolled && 'scale-[0.88]',
              )}
            />

            <span
              className={cn(
                'hidden text-[9px] font-semibold tracking-[0.2em] text-muted-foreground transition-all duration-500 lg:inline-block',
                scrolled
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-2 opacity-0',
              )}
            >
              BEYOND THE ORDINARY
            </span>
          </div>

          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label="Основная навигация"
          >
            {navItems.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative py-1 text-sm font-medium transition-colors hover:text-foreground',
                      isActive
                        ? 'text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-primary'
                        : 'text-muted-foreground',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Открыть меню"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent className="bg-[#fdfbfb]">
                <SheetHeader className="pt-8">
                  <SheetTitle className="font-display text-4xl">
                    MAORI<span className="text-primary">.</span>
                  </SheetTitle>
                  <SheetDescription>
                    Спокойный дизайн, натуральные ткани и вещи, которые остаются с вами.
                  </SheetDescription>
                </SheetHeader>

                <div className="flex flex-col px-6">
                  {navItems.map((item, index) => (
                    <SheetClose asChild key={item.label}>
                      <Link
                        to={item.to}
                        className="flex items-center justify-between border-b border-border/70 py-4 font-display text-3xl tracking-tight transition-colors hover:text-primary"
                      >
                        {item.label}
                        <span className="font-sans text-[10px] tracking-widest text-muted-foreground">
                          0{index + 1}
                        </span>
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                <div className="px-6 pt-7">
                  <p className="eyebrow mb-3">Категории</p>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((category) => (
                      <SheetClose asChild key={category.id}>
                        <Link
                          to={`/catalog?cat=${category.id}`}
                          className="rounded-2xl border border-border/80 bg-white px-4 py-3 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-accent"
                        >
                          {category.title}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                <div className="mt-auto border-t border-border/70 p-6">
                  <p className="text-sm text-muted-foreground">
                    Пн–Вс, 10:00–20:00
                    <br />
                    <a
                      href="tel:+74951234567"
                      className="mt-1 inline-block font-medium text-foreground"
                    >
                      +7 (495) 123-45-67
                    </a>
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <Button variant="outline" size="icon" asChild>
                      <a
                        href="https://t.me"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Telegram"
                      >
                        <Send className="size-4" />
                      </a>
                    </Button>

                    <Button variant="outline" size="icon" asChild>
                      <a href="mailto:hello@maori.store" aria-label="Написать нам">
                        <ArrowRight className="size-4 -rotate-45" />
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Button
              variant="ghost"
              size="sm"
              className="hidden gap-2 px-3 text-sm md:inline-flex"
              asChild
            >
              <Link
                to="/cart"
                aria-label={`Корзина, ${count} ${pluralize(count, ['товар', 'товара', 'товаров'])}`}
              >
                <ShoppingBag className="size-[18px]" />
                <span className="hidden lg:inline">Корзина</span>

                {count > 0 && (
                  <Badge className="ml-0.5 min-w-5 px-1.5 py-0.5 text-[10px] tabular-nums">
                    {count}
                  </Badge>
                )}
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="iconSm"
              className="relative md:hidden"
              aria-label={`Корзина, ${count} ${pluralize(count, ['товар', 'товара', 'товаров'])}`}
            >
              <Link to="/cart">
                <ShoppingBag className="size-5" />

                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex size-[18px] items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  )
}

