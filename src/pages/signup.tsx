import { AuthScreen } from '@/components/auth-screen'
import { usePageMeta } from '@/lib/use-page-meta'

export function SignupPage() {
  usePageMeta('Create account | Form & Flora', 'Create a Form & Flora account for a more personal skincare routine.')
  return <AuthScreen mode="signup" />
}
