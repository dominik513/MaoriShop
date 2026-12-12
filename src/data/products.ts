export type CategoryId = 'clothing' | 'shoes' | 'bags' | 'accessories'

export type ProductColor = {
  name: string
  hex: string
  /** Index of the matching image in product.images */
  image: number
}

export type Product = {
  id: number
  slug: string
  name: string
  type: string
  category: CategoryId
  price: number
  oldPrice?: number
  description: string
  details: string[]
  colors: ProductColor[]
  sizes: string[]
  images: string[]
  badge?: 'sale' | 'new' | 'hit'
  popular?: boolean
  rating: number
  reviews: number
}

const palette = {
  green: { name: 'Зелёный', hex: '#4f6654' },
  olive: { name: 'Оливковый', hex: '#6c6349' },
  ocean: { name: 'Океан', hex: '#4c6a73' },
  purple: { name: 'Фиолетовый', hex: '#5a5470' },
  red: { name: 'Малиновый', hex: '#7c4358' },
  clay: { name: 'Терракота', hex: '#8b6852' },
  black: { name: 'Чёрный', hex: '#23201e' },
  white: { name: 'Белый', hex: '#f1eee8' },
  grey: { name: 'Серый', hex: '#a5a09a' },
  clear: { name: 'Прозрачный', hex: '#ddd6c9' },
  beige: { name: 'Бежевый', hex: '#c7ab8e' },
  graphite: { name: 'Графит', hex: '#37332f' },
} as const

type PaletteKey = keyof typeof palette

const color = (key: PaletteKey, image = 0): ProductColor => ({ ...palette[key], image })
const image = (slug: string, n: number) => `/images/products/${slug}/${n}.jpg`
const gallery = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => image(slug, i + 1))

const CLOTHING = ['XS', 'S', 'M', 'L', 'XL']
const SHOES = ['36', '37', '38', '39', '40', '41']
const ONE_SIZE = ['ONE SIZE']

export const categories: {
  id: CategoryId
  title: string
  description: string
  image: string
}[] = [
  {
    id: 'clothing',
    title: 'Одежда',
    description: 'Худи, футболки и трикотаж',
    image: image('hoodie', 1),
  },
  {
    id: 'shoes',
    title: 'Обувь',
    description: 'Кроссовки и слайды',
    image: image('sneakers-white', 1),
  },
  {
    id: 'bags',
    title: 'Сумки',
    description: 'Рюкзаки на каждый день',
    image: image('backpack', 2),
  },
  {
    id: 'accessories',
    title: 'Аксессуары',
    description: 'Очки, шапки и детали',
    image: image('sunglasses-black', 1),
  },
]

export const products: Product[] = [
  {
    id: 1,
    slug: 'soft-hoodie',
    name: 'Худи Soft',
    type: 'Худи',
    category: 'clothing',
    price: 8990,
    oldPrice: 10990,
    description:
      'Худи свободного кроя из плотного органического хлопка. Мягкий начёс, капюшон на подкладке и карман-кенгуру — та самая вещь, которую хочется надеть сразу после пробуждения.',
    details: [
      '100% органический хлопок, 420 г/м²',
      'Мягкий начёс внутри',
      'Свободный крой, плечо спущено',
      'Стирка при 30 °C, не сушить в машине',
    ],
    colors: [color('clay', 0), color('ocean', 1), color('purple', 2), color('green', 3), color('red', 4)],
    sizes: CLOTHING,
    images: gallery('hoodie', 5),
    badge: 'sale',
    popular: true,
    rating: 4.9,
    reviews: 214,
  },
  {
    id: 2,
    slug: 'crewneck-soft',
    name: 'Свитшот Crew',
    type: 'Свитшоты',
    category: 'clothing',
    price: 6490,
    description:
      'Свитшот с круглым воротом и слегка спущенной линией плеча. Плотный футер держит форму, а мягкая резинка не давит. Спокойная база для повседневных образов.',
    details: [
      '95% хлопок, 5% эластан',
      'Футер с начёсом, 360 г/м²',
      'Прямой крой унисекс',
      'Бережная стирка при 30 °C',
    ],
    colors: [color('green', 0), color('olive', 3)],
    sizes: CLOTHING,
    images: gallery('crewneck', 5),
    rating: 4.8,
    reviews: 156,
  },
  {
    id: 3,
    slug: 'tshirt-daily',
    name: 'Футболка Daily',
    type: 'Футболки',
    category: 'clothing',
    price: 3490,
    description:
      'Футболка из лёгкого хлопка с деликатной посадкой по фигуре. Чистые линии, аккуратная горловина и плотность, при которой ткань не просвечивает.',
    details: [
      '100% хлопок пима, 180 г/м²',
      'Слегка приталенный крой',
      'Усиленная горловина',
      'Машинная стирка при 30 °C',
    ],
    colors: [
      color('green', 0),
      color('olive', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: CLOTHING,
    images: gallery('tshirt', 5),
    badge: 'new',
    popular: true,
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 4,
    slug: 'tshirt-boxy',
    name: 'Футболка Boxy',
    type: 'Футболки',
    category: 'clothing',
    price: 3990,
    description:
      'Футболка с прямой посадкой и чуть удлинённой спинкой. Плотный хлопок держит объём, поэтому вещь одинаково хорошо смотрится и соло, и под расстёгнутой рубашкой.',
    details: [
      '100% хлопок, 220 г/м²',
      'Крой oversize',
      'Широкий рукав',
      'Стирка при 30 °C',
    ],
    colors: [color('green', 0), color('olive', 3)],
    sizes: CLOTHING,
    images: gallery('tshirt-boxy', 5),
    rating: 4.6,
    reviews: 64,
  },
  {
    id: 5,
    slug: 'leggings-form',
    name: 'Леггинсы Form',
    type: 'Леггинсы',
    category: 'clothing',
    price: 4290,
    description:
      'Леггинсы с высокой посадкой из эластичного полотна. Плотно поддерживают, не просвечивают и остаются комфортными на протяжении всего дня.',
    details: [
      '78% полиамид, 22% эластан',
      'Высокая посадка',
      'Плоские швы',
      'Деликатная стирка при 30 °C',
    ],
    colors: [color('green', 0), color('olive', 2), color('ocean', 4)],
    sizes: CLOTHING,
    images: gallery('leggings', 5),
    popular: true,
    rating: 4.8,
    reviews: 187,
  },
  {
    id: 6,
    slug: 'joggers-relax',
    name: 'Джоггеры Relax',
    type: 'Брюки',
    category: 'clothing',
    price: 6990,
    description:
      'Джоггеры на мягкой резинке с регулируемым поясом. Свободные в бедре и сужающиеся к низу — идеальный баланс между домашним комфортом и городским видом.',
    details: [
      '95% хлопок, 5% эластан',
      'Футер с начёсом',
      'Боковые карманы и задний карман',
      'Стирка при 30 °C',
    ],
    colors: [color('green', 0), color('olive', 3)],
    sizes: CLOTHING,
    images: gallery('sweatpants', 5),
    rating: 4.7,
    reviews: 73,
  },
  {
    id: 7,
    slug: 'half-zip',
    name: 'Лонгслив Half Zip',
    type: 'Лонгсливы',
    category: 'clothing',
    price: 7490,
    description:
      'Лонгслив с короткой молнией и высоким воротом. Мягкий трикотаж средней плотности — вещь, которая легко переходит из прохладного утра в вечернюю прогулку.',
    details: [
      '100% хлопок, 300 г/м²',
      'Молния YKK',
      'Высокий ворот',
      'Стирка при 30 °C',
    ],
    colors: [
      color('green', 0),
      color('clay', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: CLOTHING,
    images: gallery('halfzip', 5),
    rating: 4.8,
    reviews: 51,
  },
  {
    id: 8,
    slug: 'puffer-light',
    name: 'Пуховик Light',
    type: 'Куртки',
    category: 'clothing',
    price: 14990,
    description:
      'Лёгкий пуховик без лишнего объёма. Утеплитель сохраняет тепло даже в сырую погоду, а компактная стёжка позволяет сложить куртку в сумку.',
    details: [
      'Верх: переработанный нейлон',
      'Утеплитель: PrimaLoft®',
      'Водоотталкивающая пропитка',
      'Химчистка или деликатная стирка',
    ],
    colors: [
      color('green', 0),
      color('clay', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: CLOTHING,
    images: gallery('puffer-light', 5),
    rating: 4.9,
    reviews: 42,
  },
  {
    id: 9,
    slug: 'puffer-cloud',
    name: 'Пуховик Cloud',
    type: 'Куртки',
    category: 'clothing',
    price: 18990,
    oldPrice: 22990,
    description:
      'Объёмный пуховик с глубоким капюшоном и высоким воротом. Продуманная конструкция сохраняет тепло, не создавая ощущения тяжести.',
    details: [
      'Верх: нейлон с матовой текстурой',
      'Натуральный пух и перо 80/20',
      'Съёмный капюшон',
      'Профессиональная чистка',
    ],
    colors: [
      color('green', 0),
      color('clay', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: CLOTHING,
    images: gallery('puffer', 5),
    badge: 'sale',
    rating: 4.8,
    reviews: 39,
  },
  {
    id: 10,
    slug: 'sneakers-canvas',
    name: 'Кеды Canvas',
    type: 'Кроссовки',
    category: 'shoes',
    price: 7990,
    description:
      'Кеды из плотного хлопкового канваса на мягкой резиновой подошве. Универсальная пара, которая одинаково уместна с джинсами и с платьем.',
    details: [
      'Верх: 100% хлопковый канвас',
      'Подошва: вулканизированная резина',
      'Съёмная стелька',
      'Не стирать в машине',
    ],
    colors: [
      color('green', 0),
      color('clay', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: SHOES,
    images: gallery('sneakers-canvas', 5),
    rating: 4.6,
    reviews: 122,
  },
  {
    id: 11,
    slug: 'sneakers-blanc',
    name: 'Кроссовки Blanc',
    type: 'Кроссовки',
    category: 'shoes',
    price: 12990,
    description:
      'Кожаные кроссовки с минималистичным силуэтом. Мягкая кожа, аккуратная прошивка и тонкая подошва — пара, которая стареет красиво.',
    details: [
      'Верх: гладкая телячья кожа',
      'Подкладка: текстиль',
      'Кожаная стелька',
      'Уход специальными средствами',
    ],
    colors: [color('white', 0)],
    sizes: SHOES,
    images: gallery('sneakers-white', 3),
    badge: 'hit',
    popular: true,
    rating: 4.9,
    reviews: 308,
  },
  {
    id: 12,
    slug: 'sneakers-grey',
    name: 'Кроссовки Grey',
    type: 'Кроссовки',
    category: 'shoes',
    price: 12490,
    description:
      'Кроссовки из зернистой кожи в спокойном сером оттенке. Чуть более спортивная форма и всё та же выверенная посадка.',
    details: [
      'Верх: зернистая кожа',
      'Резиновая подошва',
      'Мягкая амортизация',
      'Уход специальными средствами',
    ],
    colors: [color('grey', 0)],
    sizes: SHOES,
    images: gallery('sneakers-grey', 3),
    rating: 4.7,
    reviews: 87,
  },
  {
    id: 13,
    slug: 'sneakers-high',
    name: 'Кеды High Top',
    type: 'Кроссовки',
    category: 'shoes',
    price: 9990,
    description:
      'Высокие кеды из плотного текстиля с контрастной шнуровкой. Поддерживают голеностоп и добавляют характера самому простому образу.',
    details: [
      'Верх: плотный текстиль',
      'Высокая посадка',
      'Резиновая подошва',
      'Рекомендована ручная чистка',
    ],
    colors: [color('beige', 0)],
    sizes: SHOES,
    images: gallery('sneakers-high', 3),
    badge: 'new',
    rating: 4.5,
    reviews: 46,
  },
  {
    id: 14,
    slug: 'slides-pool',
    name: 'Слайды Pool',
    type: 'Слайды',
    category: 'shoes',
    price: 3990,
    description:
      'Слайды с мягкой формованной стелькой. Лёгкие, практичные и приятные на ощупь — для дома, бассейна и летних прогулок.',
    details: [
      'EVA-пена',
      'Анатомическая стелька',
      'Нескользящее покрытие',
      'Легко моются',
    ],
    colors: [color('graphite', 0)],
    sizes: SHOES,
    images: gallery('slides', 3),
    rating: 4.4,
    reviews: 58,
  },
  {
    id: 15,
    slug: 'backpack-front',
    name: 'Рюкзак Front',
    type: 'Рюкзаки',
    category: 'bags',
    price: 5990,
    description:
      'Компактный рюкзак на каждый день. Внутри — отделение для ноутбука 13", снаружи — быстрый доступ к мелочам и мягкие регулируемые лямки.',
    details: [
      'Плотный нейлон с водоотталкивающей пропиткой',
      'Отделение для ноутбука 13"',
      'Объём 14 л',
      'Не стирать в машине',
    ],
    colors: [
      color('green', 0),
      color('clay', 1),
      color('ocean', 2),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: ONE_SIZE,
    images: gallery('backpack', 5),
    popular: true,
    rating: 4.8,
    reviews: 143,
  },
  {
    id: 16,
    slug: 'sunglasses-midnight',
    name: 'Очки Midnight',
    type: 'Очки',
    category: 'accessories',
    price: 4490,
    description:
      'Солнцезащитные очки с тонкой ацетатной оправой. Классическая форма, которая подходит почти всем, и линзы с полной UV-защитой.',
    details: [
      'Ацетатная оправа',
      'Линзы 100% UV400',
      'Ширина оправы 142 мм',
      'Чехол и салфетка в комплекте',
    ],
    colors: [color('black', 0)],
    sizes: ONE_SIZE,
    images: gallery('sunglasses-black', 3),
    badge: 'hit',
    rating: 4.7,
    reviews: 91,
  },
  {
    id: 17,
    slug: 'sunglasses-clear',
    name: 'Очки Clear',
    type: 'Очки',
    category: 'accessories',
    price: 4490,
    description:
      'Очки в прозрачной оправе с мягким тёплым оттенком линз. Лёгкий акцент, который делает даже самый базовый образ выразительным.',
    details: [
      'Прозрачный ацетат',
      'Линзы 100% UV400',
      'Ширина оправы 140 мм',
      'Чехол и салфетка в комплекте',
    ],
    colors: [color('clear', 0)],
    sizes: ONE_SIZE,
    images: gallery('sunglasses-clear', 3),
    badge: 'new',
    rating: 4.6,
    reviews: 34,
  },
  {
    id: 18,
    slug: 'beanie-knit',
    name: 'Шапка Knit',
    type: 'Шапки',
    category: 'accessories',
    price: 2490,
    description:
      'Шапка крупной вязки из мягкой шерсти мериноса. Не колется, держит форму и добавляет уюта в холодные дни.',
    details: [
      '100% шерсть мериноса',
      'Крупная резинка',
      'Подкладка из мягкого хлопка',
      'Ручная стирка при 30 °C',
    ],
    colors: [
      color('ocean', 0),
      color('olive', 1),
      color('purple', 3),
      color('red', 4),
    ],
    sizes: ONE_SIZE,
    images: gallery('beanie', 5),
    rating: 4.8,
    reviews: 67,
  },
]

export const productBySlug = (slug: string) => products.find((product) => product.slug === slug)
export const productById = (id: number) => products.find((product) => product.id === id)

export const popularProducts = products.filter((product) => product.popular).slice(0, 4)

export const allTypes = Array.from(new Set(products.map((product) => product.type)))

export const allColors = Array.from(
  new Map(products.flatMap((product) => product.colors).map((c) => [c.name, c])).values(),
)

const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', ...SHOES, 'ONE SIZE']
export const allSizes = Array.from(new Set(products.flatMap((product) => product.sizes))).sort(
  (a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b),
)

export const categoryById = (id: CategoryId) => categories.find((category) => category.id === id)
