import React from 'react'
import { Line, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

export default function ChartView({ data }){
  // data is placeholder — replace with real API time series in future
  const tempData = {
    labels: data.labels,
    datasets: [{
      label: 'Temperature (°C)',
      data: data.temperature,
      borderColor: '#fb7185',
      backgroundColor: 'rgba(251,113,133,0.18)',
      tension: 0.3,
      yAxisID: 'y'
    }]
  }

  const rainData = {
    labels: data.labels,
    datasets: [{
      label: 'Precipitation (mm)',
      data: data.precipitation,
      backgroundColor: '#60a5fa'
    }]
  }

  const windData = {
    labels: data.labels,
    datasets: [{
      label: 'Wind Speed (m/s)',
      data: data.windspeed,
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245,158,11,0.16)'
    }]
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-3 rounded card-glass">
          <h4 className="text-sm text-gray-300 mb-2">Temperature Trend</h4>
          <Line data={tempData} />
        </div>
        <div className="p-3 rounded card-glass">
          <h4 className="text-sm text-gray-300 mb-2">Precipitation</h4>
          <Bar data={rainData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-3 rounded card-glass">
          <h4 className="text-sm text-gray-300 mb-2">Wind Speed</h4>
          <Line data={windData} />
        </div>
        <div className="p-3 rounded card-glass">
          <h4 className="text-sm text-gray-300 mb-2">Air Quality Index (placeholder)</h4>
          <Bar data={{labels: data.labels, datasets:[{label:'AQI', data:data.aqi, backgroundColor:'#34d399'}]}} />
        </div>
      </div>
    </div>
  )
}
