import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminPage } from '@/pages/admin'
import { HomePage } from '@/pages/home'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
