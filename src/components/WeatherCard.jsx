import React from 'react'
import { FaTemperatureHigh, FaTemperatureLow, FaCloudRain, FaWind, FaFrown } from 'react-icons/fa'

const ICONS = {
  hot: FaTemperatureHigh,
  cold: FaTemperatureLow,
  wet: FaCloudRain,
  windy: FaWind,
  uncomfortable: FaFrown,
}

export default function WeatherCard({ key: k, title, percent, color='bg-indigo-600' }){
  const Icon = ICONS[k] || FaFrown
  return (
    <div className="p-4 rounded-lg flex items-center gap-4 hover:scale-[1.01] transition-transform card-glass">
      <div className={`p-3 rounded-lg text-white ${color} shadow-lg`}>
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <div className="text-sm text-gray-300">{title}</div>
        <div className="text-2xl font-bold">{percent}%</div>
        <div className="h-2 mt-2 w-full bg-gray-800 rounded overflow-hidden">
          <div className={`h-2 ${color}`} style={{width:`${percent}%`}} />
        </div>
      </div>
    </div>
  )
}
