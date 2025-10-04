import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents, Popup, Polygon } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix marker icon path for many bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function Selector({ selection, onChange, compact }){
  useMapEvents({
    click(e){
      // Drop a pin — in future call a reverse geocoding API here
      onChange({ type: 'point', coords: [e.latlng.lat, e.latlng.lng], name: `(${e.latlng.lat.toFixed(2)}, ${e.latlng.lng.toFixed(2)})` })
    }
  })
  return null
}

export default function MapSelector({ selection, onChange=()=>{}, compact }){
  // placeholder polygon
  const polygon = [[51.51, -0.12], [51.5, -0.06], [51.49, -0.1]]

  useEffect(()=>{
    // In future: initialize drawing layer and integrate a draw plugin (e.g., leaflet-draw)
  },[])

  return (
    <div className={`w-full ${compact ? 'h-60' : 'h-80'}`}>
      <MapContainer center={selection.coords} zoom={13} className="leaflet-container rounded">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={selection.coords}>
          <Popup>{selection.name}</Popup>
        </Marker>
        {/* Example polygon showing boundary drawing — in future this would reflect user-drawn area */}
        <Polygon positions={polygon} pathOptions={{color:'#4f46e5', opacity:0.6}} />
        <Selector selection={selection} onChange={onChange} compact={compact} />
      </MapContainer>
    </div>
  )
}
