import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'

import App from './App'
import { CartProvider } from './store/cart'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
        <Toaster
          position="top-center"
          closeButton
          toastOptions={{
            classNames: {
              toast: '!rounded-2xl !border-border !bg-white !font-sans !shadow-xl',
              title: '!text-sm !font-semibold',
              description: '!text-xs !text-muted-foreground',
              actionButton: '!bg-primary !text-primary-foreground !rounded-full',
            },
          }}
        />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
