import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { ItineraryItem } from '../types';

interface ItineraryMapProps {
  items: ItineraryItem[];
}

export const ItineraryMap: React.FC<ItineraryMapProps> = ({ items }) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize map if not already done
    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([25.0, 113.0], 8);

      // Add Tile Layer (OpenStreetMap Standard for better Chinese label support)
      // Note: OpenStreetMap standard tiles usually render local names (Chinese in China).
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(mapRef.current);
      
      // Add Zoom Control with Chinese tooltips
      L.control.zoom({ 
        position: 'bottomright',
        zoomInTitle: '放大',
        zoomOutTitle: '缩小'
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    // Clear existing layers (markers, polylines)
    map.eachLayer((layer) => {
      // Keep tile layer, remove everything else (markers, polylines, popups)
      if (!(layer instanceof L.TileLayer)) {
        map.removeLayer(layer);
      }
    });

    const markers: L.Marker[] = [];
    const pathCoordinates: [number, number][] = [];

    // Icon Factories
    const createIcon = (color: string, iconHtml: string) => {
      return L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
            ${iconHtml}
          </div>
          <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid ${color}; position: absolute; bottom: -8px; left: 10px;"></div>
        `,
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -42]
      });
    };

    const destIcon = createIcon('#3b82f6', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>');
    const parkingIcon = createIcon('#f97316', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>');

    // Process items to build markers and path
    items.forEach(item => {
      // Main Location Marker
      if (item.location) {
        const coord: [number, number] = [item.location.lat, item.location.lng];
        pathCoordinates.push(coord);

        const marker = L.marker(coord, { icon: destIcon })
          .addTo(map)
          .bindPopup(`
            <div class="font-sans">
              <div class="text-xs text-blue-500 font-bold uppercase mb-1">${item.time}</div>
              <h3 class="font-bold text-gray-800 text-sm mb-1">${item.locationName || item.activity}</h3>
              <p class="text-xs text-gray-600">${item.note || ''}</p>
            </div>
          `);
        markers.push(marker);
      }

      // Parking Marker
      if (item.parkingLocation) {
        const marker = L.marker([item.parkingLocation.lat, item.parkingLocation.lng], { icon: parkingIcon })
          .addTo(map)
          .bindPopup(`
            <div class="font-sans">
              <div class="text-xs text-orange-500 font-bold uppercase mb-1">推荐停车</div>
              <h3 class="font-bold text-gray-800 text-sm mb-1">${item.parking}</h3>
            </div>
          `);
        markers.push(marker);
      }
    });

    // Draw Polyline connecting the path items in order
    if (pathCoordinates.length > 1) {
      L.polyline(pathCoordinates, {
        color: '#3b82f6', // Blue-500
        weight: 3,
        opacity: 0.6,
        dashArray: '5, 10', // Dashed line to indicate travel path
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);
    }

    // Fit bounds if markers exist
    if (markers.length > 0) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds(), { padding: [50, 50], maxZoom: 15 });
    } else {
        // Fallback view if no markers
        map.setView([24.5, 113.5], 7);
    }

  }, [items]);

  return (
    <div className="relative w-full h-64 bg-slate-100 rounded-2xl overflow-hidden shadow-inner border border-slate-200 z-0">
        <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};