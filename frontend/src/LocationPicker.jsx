import { useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix the default marker icons when using Vite.
delete L.Icon.Default.prototype._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})

function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect({
        lat: event.latlng.lat,
        lng: event.latlng.lng
      })
    }
  })

  return null
}

async function getAddressFromCoordinates(lat, lng) {
  const url =
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`

  const response = await fetch(url)
  if (!response.ok) throw new Error('Address lookup failed.')

  const result = await response.json()
  return result.display_name || ''
}

function MapSearch({ onLocationSelect }) {
  const map = useMap()
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')

  async function searchLocation() {
    if (!query.trim() || searching) return

    setSearching(true)
    setError('')

    try {
      const url =
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query.trim())}`

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Location search failed.')
      }

      const results = await response.json()

      if (!results.length) {
        setError('Location not found. Try another search.')
        return
      }

      const location = {
        lat: Number(results[0].lat),
        lng: Number(results[0].lon)
      }

      map.flyTo([location.lat, location.lng], 16)
      onLocationSelect(location)
    } catch {
      setError('Unable to search right now. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      searchLocation()
    }
  }

  return (
    <div
      className="location-search"
      style={{
        position: 'absolute',
        top: '10px',
        left: '50px',
        right: '10px',
        zIndex: 1000,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        alignItems: 'center',
        pointerEvents: 'none'
      }}
    >
      <input
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search area, road or landmark..."
        aria-label="Search complaint location"
        style={{
          flex: '1 1 190px',
          minWidth: 0,
          maxWidth: '420px',
          padding: '10px 12px',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          background: '#fff',
          pointerEvents: 'auto'
        }}
      />

      <button
        type="button"
        onClick={searchLocation}
        disabled={searching || !query.trim()}
        style={{
          padding: '10px 14px',
          border: 0,
          borderRadius: '8px',
          background: '#1f4f46',
          color: '#fff',
          cursor: searching ? 'wait' : 'pointer',
          pointerEvents: 'auto'
        }}
      >
        {searching ? 'Searching...' : 'Search'}
      </button>

      {error && (
        <span
          role="alert"
          style={{
            flexBasis: '100%',
            width: 'fit-content',
            maxWidth: '420px',
            padding: '6px 9px',
            borderRadius: '6px',
            background: '#fff',
            color: '#b42318',
            fontSize: '13px',
            pointerEvents: 'auto'
          }}
        >
          {error}
        </span>
      )}
    </div>
  )
}

export default function LocationPicker({ value, onChange }) {
  const defaultPosition = [20.0063, 73.7797]
  const selectedPosition = value ? [value.lat, value.lng] : null
  const [addressStatus, setAddressStatus] = useState('')

  async function selectMapPoint(point) {
    onChange(point)
    setAddressStatus('Finding the address for this pin...')

    try {
      const address = await getAddressFromCoordinates(point.lat, point.lng)
      onChange({ ...point, address })
      setAddressStatus(address || 'Address not found. You can type a nearby landmark in the Location field.')
    } catch {
      setAddressStatus('Address lookup is unavailable. You can type a nearby landmark in the Location field; the coordinates will still be saved.')
    }
  }

  return (
    <div className="location-picker">
      <MapContainer
        center={selectedPosition || defaultPosition}
        zoom={13}
        scrollWheelZoom
        style={{
          height: '350px',
          width: '100%',
          borderRadius: '12px',
          zIndex: 1
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapSearch onLocationSelect={selectMapPoint} />
        <MapClickHandler onLocationSelect={selectMapPoint} />

        {selectedPosition && (
          <Marker
            position={selectedPosition}
            draggable
            eventHandlers={{
              dragend(event) {
                const position = event.target.getLatLng()

                selectMapPoint({
                  lat: position.lat,
                  lng: position.lng
                })
              }
            }}
          />
        )}
      </MapContainer>

      {addressStatus && (
        <p style={{ marginTop: '8px', fontSize: '13px' }} aria-live="polite">
          {addressStatus}
        </p>
      )}

      {value ? (
        <div
          className="selected-location"
          style={{
            marginTop: '10px',
            padding: '10px 12px',
            borderRadius: '8px',
            background: '#eef6f3',
            color: '#174b3f',
            fontSize: '14px'
          }}
        >
          <strong>Selected coordinates</strong>
          <p>Latitude: {value.lat.toFixed(6)}</p>
          <p>Longitude: {value.lng.toFixed(6)}</p>
        </div>
      ) : (
        <p style={{ marginTop: '8px', fontSize: '13px' }}>
          No map location selected yet. Search for a place, then click the map to place the pin.
        </p>
      )}
    </div>
  )
}
