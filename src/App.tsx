import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import './App.css'

function App() {
  return (
    <Map
      initialViewState={{
        longitude: 121.537,
        latitude: 25.05044,
        zoom: 14
      }}
      style={{ width: 600, height: 400 }}
      mapStyle="https://pnorman.github.io/tilekiln-shortbread-demo/colorful.json"
    />
  )
}

export default App
