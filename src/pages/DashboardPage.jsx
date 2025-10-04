import React, { useState } from 'react'
import Topbar from '../components/Topbar'
import Footer from '../components/Footer'
import MapSelector from '../components/MapSelector'
import WeatherCard from '../components/WeatherCard'
import ChartView from '../components/ChartView'
import DataDownload from '../components/DataDownload'
import placeholder from '../data/placeholder'

export default function DashboardPage(){
  const [selection, setSelection] = useState({ type: 'point', coords: [51.505, -0.09], name: 'London' })
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10))
  const [placeInput, setPlaceInput] = useState('')

  // In future: replace placeholder with API call to fetch actual probabilities
  const probabilities = placeholder.probabilities

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <main className="container mx-auto px-4 py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 space-y-6">
            <div className="card-glass p-4 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-2">Location & Date</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <MapSelector selection={selection} onChange={setSelection} />
                <div className="flex-1">
                  <label className="block text-sm text-gray-300 mb-1">Search by place name</label>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 bg-gray-800 border border-gray-700 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
                      placeholder="Type a city or place name (e.g. New York)"
                      value={placeInput}
                      onChange={(e)=>setPlaceInput(e.target.value)}
                    />
                    <button
                      className="px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-500 transition"
                      onClick={()=>{
                        // Placeholder: here you'd call a geocoding API (Mapbox, Nominatim, Google) to resolve
                        // the typed place into coordinates and update selection with { coords, name }
                        // For now we just update the display name.
                        if(placeInput.trim()) setSelection(s => ({ ...s, name: placeInput }))
                      }}
                    >Use</button>
                  </div>
                  <div className="text-xs text-gray-400 mt-2">Tip: Click the map to drop a pin. Draw a boundary to select an area (placeholder).</div>

                  <div className="mt-4">
                    <label className="block text-sm text-gray-300 mb-1">Select date</label>
                    <input
                      className="w-full bg-gray-800 border border-gray-700 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
                      type="date"
                      value={date}
                      onChange={(e)=>setDate(e.target.value)}
                    />
                    <p className="text-xs text-gray-400 mt-2">Selected: {date} — {selection.name}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-glass p-4 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Extreme Weather Probabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {probabilities.map(p => (
                  <WeatherCard key={p.key} {...p} />
                ))}
              </div>
            </div>

            <div className="card-glass p-4 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Detailed Metrics</h2>
              <ChartView data={placeholder.charts} />
            </div>
          </section>

          <aside className="space-y-6">
            <div className="card-glass p-4 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-3">Map</h3>
              <div style={{height: 300}} className="rounded overflow-hidden">
                {/* MapSelector also renders a map; this small map view is a quick overlay */}
                <MapSelector compact selection={selection} onChange={setSelection} />
              </div>
            </div>

            <div className="card-glass p-4 rounded-lg shadow-lg">
              <h3 className="text-lg font-semibold mb-3">Export / Download</h3>
              <DataDownload data={{ selection, date, probabilities, charts: placeholder.charts }} />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
