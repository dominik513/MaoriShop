const rub = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function formatPrice(value: number) {
  return rub.format(value)
}

export function pluralize(value: number, forms: [string, string, string]) {
  const abs = Math.abs(value) % 100
  const last = abs % 10
  if (abs > 10 && abs < 20) return forms[2]
  if (last > 1 && last < 5) return forms[1]
  if (last === 1) return forms[0]
  return forms[2]
}

export function sizeLabel(size: string) {
  return size === 'ONE SIZE' ? 'One size' : size
}
