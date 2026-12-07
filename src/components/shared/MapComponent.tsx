'use client';

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMap } from "react-leaflet";
import L from "leaflet";
import { MapMarker } from "@/types";
import { MARKER_HEX, type RTZone } from "@/data/map";

// Fix leaflet default icon
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function createLetterIcon(type: string, letter: string, isSelected: boolean) {
  const color = MARKER_HEX[type] || "#166534";
  const size = isSelected ? 36 : 30;
  const ring = isSelected ? `box-shadow:0 0 0 4px ${color}33, 0 4px 12px rgba(0,0,0,0.28);` : `box-shadow:0 2px 8px rgba(0,0,0,0.25);`;

  return L.divIcon({
    className: "",
    html: `<div style="background:${color};width:${size}px;height:${size}px;border-radius:9999px;border:2.5px solid #FFFFFF;${ring}display:flex;align-items:center;justify-content:center;color:#FFFFFF;font-weight:700;font-size:${isSelected ? 14 : 12}px;font-family:system-ui,sans-serif;transition:all 0.2s;">${letter}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  });
}

function createZoneLabelIcon(label: string, color: string) {
  return L.divIcon({
    className: "",
    html: `<div style="color:${color};font-weight:700;font-size:11px;font-family:system-ui,sans-serif;text-shadow:0 1px 2px rgba(255,255,255,0.95);white-space:nowrap;">${label}</div>`,
    iconSize: [48, 16],
    iconAnchor: [0, 0],
  });
}

function MapFlyController({
  selectedMarker,
}: {
  selectedMarker?: MapMarker;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedMarker) {
      map.flyTo([selectedMarker.lat, selectedMarker.lng], 16, {
        duration: 0.6,
      });
    }
  }, [map, selectedMarker]);

  return null;
}

interface Props {
  center: { lat: number; lng: number };
  markers: MapMarker[];
  rtZones?: RTZone[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  mapMode?: "peta" | "satelit";
}

export default function MapComponent({
  center,
  markers,
  rtZones = [],
  selectedId,
  onSelect,
  mapMode = "peta",
}: Props) {
  const markerRefs = useRef<Record<string, L.Marker | null>>({});
  const selectedMarker = markers.find((m) => m.id === selectedId);

  useEffect(() => {
    if (selectedId && markerRefs.current[selectedId]) {
      markerRefs.current[selectedId]?.openPopup();
    }
  }, [selectedId, markers]);

  const tileUrl =
    mapMode === "satelit"
      ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  const tileAttribution =
    mapMode === "satelit"
      ? "Tiles &copy; Esri"
      : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={16}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer key={mapMode} attribution={tileAttribution} url={tileUrl} />

      <MapFlyController selectedMarker={selectedMarker} />

      {rtZones.map((zone) => (
        <Polygon
          key={zone.id}
          positions={zone.bounds}
          pathOptions={{
            color: zone.color,
            weight: 1.8,
            dashArray: "5 5",
            fillColor: zone.fillColor,
            fillOpacity: 0.16,
          }}
        />
      ))}

      {rtZones.map((zone) => (
        <Marker
          key={`${zone.id}-label`}
          position={zone.labelPos}
          icon={createZoneLabelIcon(zone.label, zone.color)}
          interactive={false}
        />
      ))}

      {markers.map((marker) => {
        const letter = marker.letter || marker.name.charAt(0).toUpperCase();
        const isSelected = marker.id === selectedId;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${marker.lat},${marker.lng}`;

        return (
          <Marker
            key={marker.id}
            position={[marker.lat, marker.lng]}
            icon={createLetterIcon(marker.type, letter, isSelected)}
            ref={(ref) => {
              markerRefs.current[marker.id] = ref;
            }}
            eventHandlers={{
              click: () => onSelect?.(marker.id),
            }}
          >
            <Popup>
              <div className="min-w-[210px] py-0.5">
                {marker.image && (
                  <img
                    src={marker.image}
                    alt={marker.name}
                    className="w-full h-24 object-cover rounded-lg mb-2"
                  />
                )}
                <div className="font-bold text-[#1D2B22] text-sm">{marker.name}</div>
                {marker.description && (
                  <p className="text-[#55665C] text-xs mt-1 leading-relaxed">
                    {marker.description}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-3">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-[#166534] hover:bg-[#15803D] !text-white text-[11px] font-semibold px-3 py-1.5 rounded-full transition-colors no-underline"
                  >
                    Petunjuk arah
                  </a>
                  {marker.href && (
                    <a
                      href={marker.href}
                      className="flex-1 text-center bg-white hover:bg-[#F8FAF5] !text-[#1D2B22] border border-[#DCE9DF] text-[11px] font-semibold px-3 py-1.5 rounded-full transition-colors no-underline"
                    >
                      Detail
                    </a>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
