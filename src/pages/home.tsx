import { Storefront } from '@/components/storefront'
import { usePageMeta } from '@/lib/use-page-meta'

export function HomePage() {
  usePageMeta(
    'Form & Flora — Good skin. Good to you.',
    'Thoughtful skincare essentials from Form & Flora. Shop the collection, create an account, and explore our store workspace.',
  )
  return <Storefront />
}
