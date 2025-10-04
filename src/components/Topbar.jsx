import React from 'react'
import { FiSun, FiMenu } from 'react-icons/fi'

export default function Topbar(){
  return (
    <header className="w-full bg-gradient-to-r from-gray-900/80 via-gray-900 to-gray-800/60 border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-gray-800/40 transition"><FiMenu size={20} /></button>
          <div>
            <div className="text-lg font-bold">Weather Dashboard</div>
            <div className="text-xs text-gray-400">Explore extreme weather probabilities</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-2 rounded bg-gray-800 hover:bg-gray-700 transition">Sign in</button>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <FiSun /> <span>Dark</span>
          </div>
        </div>
      </div>
    </header>
  )
}
