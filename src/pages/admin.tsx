import { AdminDashboard } from '@/components/admin-dashboard'
import { usePageMeta } from '@/lib/use-page-meta'

export function AdminPage() {
  usePageMeta('Admin workspace | Form & Flora', 'Manage Form & Flora products and projects.')
  return <AdminDashboard />
}
