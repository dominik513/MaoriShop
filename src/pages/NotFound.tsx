import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-blush text-primary">
        <Compass className="size-7" />
      </div>
      <p className="mt-6 font-display text-7xl leading-none text-primary">404</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">Страница не найдена</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Возможно, вещь уже разобрали или ссылка устарела. Загляните в каталог — там много
        хорошего.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link to="/catalog">
            В каталог
            <Compass className="size-4" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">
            <ArrowLeft className="size-4" />
            На главную
          </Link>
        </Button>
      </div>
    </div>
  )
}
