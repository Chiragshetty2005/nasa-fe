import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t border-gray-800 mt-6">
      <div className="container mx-auto px-4 py-4 text-center text-sm text-gray-500">
        Built as a frontend demo — placeholder data only. © {new Date().getFullYear()}
      </div>
    </footer>
  )
}
