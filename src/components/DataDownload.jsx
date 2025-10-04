import React from 'react'
import Papa from 'papaparse'

export default function DataDownload({ data }){
  function downloadCSV(){
    // Placeholder export: convert current payload to CSV
    const flat = [{ selection: JSON.stringify(data.selection), date: data.date, probabilities: JSON.stringify(data.probabilities) }]
    const csv = Papa.unparse(flat)
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'weather-data.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  function downloadJSON(){
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'weather-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-3">
      <button onClick={downloadCSV} className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 transition">Download CSV</button>
      <button onClick={downloadJSON} className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition">Download JSON</button>
      <div className="text-xs text-gray-400 mt-2">Note: These are placeholder downloads. Replace with real dataset export once API is connected.</div>
    </div>
  )
}
