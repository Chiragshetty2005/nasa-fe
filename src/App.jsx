import React from 'react'
import DashboardPage from './pages/DashboardPage'

console.log('[diagnostic] src/App.jsx loaded')

export default function App(){
  console.log('[diagnostic] App render start')
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <DashboardPage />
    </div>
  )
}
