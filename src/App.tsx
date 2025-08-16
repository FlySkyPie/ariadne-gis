import { useResizeDetector } from 'react-resize-detector';
import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import { SimpleLayer } from './layers/simple';

function App() {
  const { width, height, ref } = useResizeDetector<HTMLDivElement>();


  return (
    <div
      ref={ref}
      style={{
        width: '100vw',
        height: '100vh',
      }}>
      <Map
        initialViewState={{
          longitude: 121.537,
          latitude: 25.05044,
          zoom: 14
        }}
        style={{ width, height }}
        mapStyle="https://pnorman.github.io/tilekiln-shortbread-demo/colorful.json"
      >
        <SimpleLayer />
      </Map>
    </div>
  )
}

export default App
