/*
  Shared Leaflet basemap for all FBMP maps.

  CARTO basemaps (basemaps.cartocdn.com) now require an API key and return an
  "API KEY REQUIRED" tile without one. Esri's Light Gray Canvas is a key-free,
  visually equivalent light basemap (same approach as uiLoonWeb).

  Usage:  lightGrayBasemap().addTo(map);
  Requires the global `L` from the Leaflet <script> tag.
*/
const ESRI_CANVAS = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas';

// Esri Light Gray Canvas: colorless base + place-name labels. Tiles exist to z16; upscale beyond.
export function lightGrayBasemap() {
  return L.layerGroup([
    L.tileLayer(`${ESRI_CANVAS}/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
      maxZoom: 19, maxNativeZoom: 16,
      attribution: '&copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
    }),
    L.tileLayer(`${ESRI_CANVAS}/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}`, {
      maxZoom: 19, maxNativeZoom: 16
    })
  ]);
}
