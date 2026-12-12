import { Route, Routes } from 'react-router-dom'

import { ScrollToTop } from '@/components/ScrollToTop'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { CartPage } from '@/pages/Cart'
import { CatalogPage } from '@/pages/Catalog'
import { HomePage } from '@/pages/Home'
import { NotFoundPage } from '@/pages/NotFound'
import { ProductPage } from '@/pages/Product'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="product/:slug" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
