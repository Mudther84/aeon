import { AuthScreen } from '@/components/auth-screen'
import { usePageMeta } from '@/lib/use-page-meta'

export function LoginPage() {
  usePageMeta('Sign in | Form & Flora', 'Sign in to your Form & Flora account.')
  return <AuthScreen mode="login" />
}
