import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps"

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

const highlightedCountries = ["USA", "CAN", "BRA", "IND", "AUS"]

export default function UserRegionChart() {
  return (
    <div className="w-full h-full">
      <ComposableMap projectionConfig={{ scale: 130 }}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map(geo => {
              const isActive = highlightedCountries.includes(
                geo.properties.ISO_A3
              )

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isActive ? "#4F46E5" : "#E5E7EB"}
                  stroke="#FFF"
                  strokeWidth={0.5}
                />
              )
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  )
}
