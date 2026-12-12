import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'

import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  allColors,
  allSizes,
  allTypes,
  categories,
  categoryById,
  products,
  type CategoryId,
} from '@/data/products'
import { pluralize, sizeLabel } from '@/lib/format'
import { cn } from '@/lib/utils'

const sortOptions = [
  { value: 'popular', label: 'По популярности' },
  { value: 'price-asc', label: 'Сначала дешёвые' },
  { value: 'price-desc', label: 'Сначала дорогие' },
  { value: 'name-asc', label: 'По названию А–Я' },
]

const typeFilters = allTypes

type FilterKey = 'type' | 'color' | 'size'

function FilterSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-bold tracking-[0.16em] uppercase">{title}</h3>
      {children}
    </div>
  )
}

function FiltersPanel({
  category,
  types,
  colors,
  sizes,
  onCategory,
  onToggle,
  onClear,
  activeCount,
}: {
  category: CategoryId | null
  types: Set<string>
  colors: Set<string>
  sizes: Set<string>
  onCategory: (category: CategoryId | null) => void
  onToggle: (key: FilterKey, value: string) => void
  onClear: () => void
  activeCount: number
}) {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Фильтры</p>
        <button
          type="button"
          onClick={onClear}
          disabled={activeCount === 0}
          className="text-xs font-semibold text-primary transition-opacity hover:opacity-70 disabled:opacity-40"
        >
          Сбросить
        </button>
      </div>

      <FilterSection title="Категория">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onCategory(null)}
            className={cn(
              'rounded-full border px-3 py-2 text-xs font-medium transition-colors',
              category === null
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-white hover:border-primary/30 hover:bg-accent',
            )}
          >
            Все
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onCategory(category === item.id ? null : item.id)}
              className={cn(
                'rounded-full border px-3 py-2 text-xs font-medium transition-colors',
                category === item.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-white hover:border-primary/30 hover:bg-accent',
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Тип">
        <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
          {typeFilters.map((type) => {
            const checked = types.has(type)
            const count = products.filter((product) => product.type === type).length
            return (
              <label
                key={type}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-[13px] transition-colors hover:text-primary"
              >
                <Checkbox checked={checked} onCheckedChange={() => onToggle('type', type)} />
                <span className="flex-1">{type}</span>
                <span className="text-[10px] text-muted-foreground">{count}</span>
              </label>
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Цвет">
        <div className="grid grid-cols-2 gap-1.5">
          {allColors.map((color) => {
            const checked = colors.has(color.name)
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => onToggle('color', color.name)}
                aria-pressed={checked}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-left text-xs transition-colors hover:bg-secondary',
                  checked && 'bg-accent font-semibold text-accent-foreground',
                )}
              >
                <span
                  className={cn(
                    'size-4 shrink-0 rounded-full border border-black/10',
                    checked && 'ring-2 ring-primary ring-offset-2',
                  )}
                  style={{ backgroundColor: color.hex }}
                />
                <span className="truncate">{color.name}</span>
              </button>
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Размер">
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((size) => {
            const checked = sizes.has(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => onToggle('size', size)}
                aria-pressed={checked}
                className={cn(
                  'min-w-10 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors',
                  checked
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-white hover:border-primary/30 hover:bg-accent',
                )}
              >
                {sizeLabel(size)}
              </button>
            )
          })}
        </div>
      </FilterSection>
    </div>
  )
}

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const categoryParam = searchParams.get('cat')
  const category = categories.some((item) => item.id === categoryParam)
    ? (categoryParam as CategoryId)
    : null
  const badge = searchParams.get('badge')
  const sort = searchParams.get('sort') ?? 'popular'

  const types = useMemo(
    () => new Set((searchParams.get('type') ?? '').split(',').filter(Boolean)),
    [searchParams],
  )
  const colors = useMemo(
    () => new Set((searchParams.get('color') ?? '').split(',').filter(Boolean)),
    [searchParams],
  )
  const sizes = useMemo(
    () => new Set((searchParams.get('size') ?? '').split(',').filter(Boolean)),
    [searchParams],
  )

  const activeCount =
    types.size + colors.size + sizes.size + (category ? 1 : 0) + (badge === 'new' ? 1 : 0)

  const filtered = useMemo(() => {
    const list = products.filter((product) => {
      if (category && product.category !== category) return false
      if (badge === 'new' && product.badge !== 'new') return false
      if (types.size > 0 && !types.has(product.type)) return false
      if (colors.size > 0 && !product.colors.some((color) => colors.has(color.name))) return false
      if (sizes.size > 0 && !product.sizes.some((size) => sizes.has(size))) return false
      return true
    })

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name-asc') return a.name.localeCompare(b.name, 'ru')
      return Number(b.popular ?? false) - Number(a.popular ?? false) || b.rating - a.rating
    })
  }, [category, badge, types, colors, sizes, sort])

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const toggleFilter = (key: FilterKey, value: string) => {
    const next = new URLSearchParams(searchParams)
    const selected = new Set((next.get(key) ?? '').split(',').filter(Boolean))
    if (selected.has(value)) selected.delete(value)
    else selected.add(value)
    if (selected.size > 0) next.set(key, Array.from(selected).join(','))
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => {
    setSearchParams({}, { replace: true })
  }

  const removeChip = (key: string, value: string) => {
    if (key === 'cat' || key === 'badge') {
      updateParam(key, null)
      return
    }
    toggleFilter(key as FilterKey, value)
  }

  const activeChips: { key: string; value: string; label: string }[] = [
    ...(category ? [{ key: 'cat', value: category, label: categoryById(category)?.title ?? '' }] : []),
    ...(badge === 'new' ? [{ key: 'badge', value: 'new', label: 'Новинки' }] : []),
    ...Array.from(types).map((value) => ({ key: 'type', value, label: value })),
    ...Array.from(colors).map((value) => ({ key: 'color', value, label: value })),
    ...Array.from(sizes).map((value) => ({ key: 'size', value, label: sizeLabel(value) })),
  ]

  const filtersProps = {
    category,
    types,
    colors,
    sizes,
    onCategory: (nextCategory: CategoryId | null) =>
      updateParam('cat', nextCategory ? nextCategory : null),
    onToggle: toggleFilter,
    onClear: clearFilters,
    activeCount,
  }

  const pageTitle = category ? categoryById(category)?.title : badge === 'new' ? 'Новинки' : 'Каталог'
  const pageDescription = category
    ? categoryById(category)?.description
    : 'Спокойные силуэты, натуральные ткани и вещи, которые остаются с вами.'

  return (
    <div className="container-page pt-8 pb-20 md:pt-10 md:pb-28">
      <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Хлебные крошки">
        <Link to="/" className="transition-colors hover:text-primary">
          Главная
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground">{pageTitle}</span>
      </nav>

      <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Коллекция Essentials</p>
          <h1 className="mt-2 font-display text-[clamp(3rem,6vw,4.8rem)] leading-[0.9] tracking-tight">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            {pageDescription}
          </p>
        </div>
        <div className="text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
          {filtered.length} {pluralize(filtered.length, ['товар', 'товара', 'товаров'])}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[248px_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-[92px] max-h-[calc(100svh-112px)] overflow-y-auto overscroll-contain rounded-3xl border border-border/80 bg-white p-6">
            <FiltersPanel {...filtersProps} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
            <div className="flex items-center gap-3">
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 lg:hidden">
                    <SlidersHorizontal className="size-4" />
                    Фильтры
                    {activeCount > 0 && (
                      <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                        {activeCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="flex flex-col bg-white p-0">
                  <SheetHeader className="px-6 pt-7">
                    <SheetTitle>Фильтры</SheetTitle>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto px-6 pt-4 pb-6">
                    <FiltersPanel {...filtersProps} />
                  </div>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button className="w-full">
                        Показать {filtered.length} {pluralize(filtered.length, ['товар', 'товара', 'товаров'])}
                      </Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <p className="hidden text-xs text-muted-foreground sm:block">
                Показано {filtered.length} из {products.length}
              </p>
            </div>

            <Select value={sort} onValueChange={(value) => updateParam('sort', value === 'popular' ? null : value)}>
              <SelectTrigger size="sm" aria-label="Сортировка">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value}`}
                  type="button"
                  onClick={() => removeChip(chip.key, chip.value)}
                  className="group flex items-center gap-1.5 rounded-full border border-border bg-white py-1.5 pr-2.5 pl-3 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {chip.label}
                  <X className="size-3 text-muted-foreground transition-colors group-hover:text-primary" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearFilters}
                className="ml-1 text-xs font-semibold text-primary underline-offset-4 hover:underline"
              >
                Сбросить всё
              </button>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-border bg-[#fcfafa] px-6 py-20 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-blush text-primary">
                <SlidersHorizontal className="size-5" />
              </div>
              <h2 className="mt-5 font-display text-3xl">Ничего не нашлось</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Попробуйте убрать один из фильтров — наверняка есть что-то ещё.
              </p>
              <Button className="mt-6" onClick={clearFilters}>
                Сбросить фильтры
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
