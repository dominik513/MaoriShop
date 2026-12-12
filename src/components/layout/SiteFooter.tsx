import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera, Send } from 'lucide-react'

import { categories } from '@/data/products'

const helpLinks = [
  { label: 'Доставка и оплата', href: '/#delivery' },
  { label: 'Возврат и обмен', href: '/#delivery' },
  { label: 'Таблица размеров', href: '/#about' },
  { label: 'Контакты', href: 'mailto:hello@maori.store' },
]

const brandLinks = [
  { label: 'О бренде', href: '/#about' },
  { label: 'Каталог', href: '/catalog' },
  { label: 'Новая коллекция', href: '/catalog?badge=new' },
  { label: 'Подарочные карты', href: '/#newsletter' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-[#fcfafa]">
      <div className="container-page grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div className="max-w-sm">
          <Link to="/" className="font-display text-4xl tracking-tight">
            maori<span className="text-primary">.</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Вещи, в которых вы собой. Спокойные силуэты, натуральные ткани и внимание к деталям —
            без лишнего шума.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary"
              aria-label="Telegram"
            >
              <Send className="size-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary"
              aria-label="Instagram"
            >
              <Camera className="size-4" />
            </a>
            <a
              href="mailto:hello@maori.store"
              className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/40 hover:bg-accent hover:text-primary"
              aria-label="Почта"
            >
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase">Каталог</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/catalog?cat=${category.id}`} className="transition-colors hover:text-primary">
                  {category.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/catalog" className="transition-colors hover:text-primary">
                Все товары
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase">Покупателям</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {helpLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.18em] uppercase">Бренд</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {brandLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-2xl border border-border/80 bg-white p-4">
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Москва, Большая Никитская, 12
              <br />
              Ежедневно 10:00–20:00
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col gap-3 py-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Maori. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/#" className="transition-colors hover:text-foreground">
              Политика конфиденциальности
            </a>
            <a href="/#" className="transition-colors hover:text-foreground">
              Публичная оферта
            </a>
            <span className="tracking-[0.12em] uppercase">Visa · Mastercard · МИР</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
