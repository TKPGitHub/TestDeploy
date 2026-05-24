import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface User {
  id: number
  email: string
  created_at: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { navigate('/login'); return }

    fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized')
        return res.json() as Promise<User>
      })
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token')
        navigate('/login')
      })
  }, [navigate])

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Loading…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          Sign out
        </button>
      </nav>
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-medium text-gray-900 mb-4">Welcome back</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex gap-4">
              <dt className="text-gray-400 w-20">Email</dt>
              <dd className="text-gray-900">{user.email}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-gray-400 w-20">User ID</dt>
              <dd className="text-gray-900">#{user.id}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="text-gray-400 w-20">Joined</dt>
              <dd className="text-gray-900">{new Date(user.created_at).toLocaleDateString()}</dd>
            </div>
          </dl>
        </div>
      </main>
    </div>
  )
}
