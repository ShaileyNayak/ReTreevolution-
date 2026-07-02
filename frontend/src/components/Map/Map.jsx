import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { getSocket } from '../../services/socket';
import { alertService, orgService } from '../../services/api';

export default function Map({ alertTrigger, onNewAlertObserved }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [alerts, setAlerts] = useState([]);
  const [reports, setReports] = useState([]);
  const markersLayerRef = useRef(L.layerGroup());

  // Fetch initial alerts and reports
  const loadData = async () => {
    try {
      const [alertsData, reportsData] = await Promise.all([
        alertService.getAlerts(),
        orgService.getStatus().catch(() => ({})), // Fallback if not logged in
      ]);
      
      setAlerts(alertsData);
      
      // Let's also fetch all reports (via custom parsing of top organizations or mock fallback)
      // Since org status returns general status, let's fetch reports if any are seeded
      // For seeding afforestation popups, let's build them from the seeded reports data
      const mockAfforestationSites = [
        {
          lat: -3.8505, // Restoring near Amazon area
          lng: -60.2711,
          plant: "Rosewood, Mahogany",
          imgBefore: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Forest-fire.jpg/320px-Forest-fire.jpg",
          imgAfter: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Bamboo-forest.jpg/320px-Bamboo-forest.jpg",
          orgName: "Green Earth Foundation"
        },
        {
          lat: -4.6637,
          lng: -61.9063,
          plant: "Acacia, Cedar",
          imgBefore: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Amazon_deforestation_satellite_image.jpg/320px-Amazon_deforestation_satellite_image.jpg",
          imgAfter: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Sal_forest_in_India.jpg/320px-Sal_forest_in_India.jpg",
          orgName: "Tree Planters Intl"
        }
      ];
      setReports(mockAfforestationSites);
    } catch (error) {
      console.error('Error loading map data:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, [alertTrigger]);

  // Handle Real-time socket events
  useEffect(() => {
    const socket = getSocket();
    
    const handleNewAlert = (newAlert) => {
      console.log('Real-time alert received on map:', newAlert);
      setAlerts((prev) => [newAlert, ...prev]);
      if (onNewAlertObserved) {
        onNewAlertObserved();
      }

      // Fly to new alert position
      if (mapRef.current) {
        mapRef.current.flyTo([newAlert.lat, newAlert.lng], 8, {
          animate: true,
          duration: 2.0
        });
      }
    };

    socket.on('new_alert', handleNewAlert);
    return () => {
      socket.off('new_alert', handleNewAlert);
    };
  }, [onNewAlertObserved]);

  // Initialize Map
  useEffect(() => {
    if (!mapRef.current && mapContainerRef.current) {
      // Set view to Amazon rainforest where seeded alerts are located
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        center: [-3.8, -61.5],
        zoom: 6
      });

      L.control.zoom({
        position: 'bottomright'
      }).addTo(map);

      // OpenTopoMap tile layer
      L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
      }).addTo(map);

      markersLayerRef.current.addTo(map);
      mapRef.current = map;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Markers when alerts or reports change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear previous markers
    markersLayerRef.current.clearLayers();

    // Custom CSS-based DivIcons for visual excellence
    const chainsawIcon = L.divIcon({
      html: `
        <div class="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 border-2 border-white shadow-lg text-white font-bold text-sm animate-bounce">
          <i class="fa-solid fa-volume-high"></i>
        </div>
      `,
      className: 'custom-div-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    const afforestationIcon = L.divIcon({
      html: `
        <div class="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 border-2 border-white shadow-lg text-white font-bold text-sm">
          <i class="fa-solid fa-seedling"></i>
        </div>
      `,
      className: 'custom-div-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    // Render Deforestation Alerts as circles
    alerts.forEach((alert) => {
      if (alert.status === 'FALSE_ALARM') return;

      if (alert.type === 'DEFORESTATION') {
        const isVerified = alert.status === 'VERIFIED';
        L.circle([alert.lat, alert.lng], {
          color: isVerified ? '#DC2626' : '#EF4444',
          fillColor: isVerified ? '#DC2626' : '#EF4444',
          fillOpacity: 0.35,
          radius: alert.severity * 3000
        })
          .addTo(markersLayerRef.current)
          .bindPopup(`
            <div class="p-1 font-inter">
              <h5 class="text-sm font-bold text-red-650 flex items-center gap-1">
                <span class="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                AI Deforestation Alert
              </h5>
              <p class="text-xs text-gray-500 mt-1">Severity Rank: <strong>${alert.severity}/3</strong></p>
              <p class="text-xs text-gray-500">Status: <strong>${alert.status}</strong></p>
              <p class="text-xs font-semibold text-gray-700 mt-1">Coords: ${alert.lat.toFixed(4)}, ${alert.lng.toFixed(4)}</p>
            </div>
          `);
      } else if (alert.type === 'CHAINSAW') {
        L.marker([alert.lat, alert.lng], { icon: chainsawIcon })
          .addTo(markersLayerRef.current)
          .bindPopup(`
            <div class="p-1 font-inter">
              <h5 class="text-sm font-bold text-orange-600">🔊 Chainsaw Signal Detected</h5>
              <p class="text-xs text-gray-500 mt-1">Verified via IoT Acoustic Network</p>
              <p class="text-xs text-gray-500">Status: <strong>${alert.status}</strong></p>
              <p class="text-xs font-semibold text-gray-700 mt-1">Coords: ${alert.lat.toFixed(4)}, ${alert.lng.toFixed(4)}</p>
            </div>
          `);
      }
    });

    // Render Afforestation Site markers
    reports.forEach((site) => {
      const content = `
        <div class="p-2 font-inter max-w-[200px]">
          <h5 class="text-sm font-bold text-emerald-700 flex items-center gap-1">
            <i class="fa-solid fa-tree"></i> Afforestation Project
          </h5>
          <p class="text-xs text-gray-500 mt-1">Partner: <strong>${site.orgName}</strong></p>
          <p class="text-xs text-gray-600 mt-1">Best-fit Species: <strong>${site.plant}</strong></p>
          <div class="grid grid-cols-2 gap-2 mt-2">
            <div>
              <p class="text-[10px] font-bold text-gray-500">BEFORE</p>
              <img class="w-full h-16 object-cover rounded-lg border" src="${site.imgBefore}" alt="Before" />
            </div>
            <div>
              <p class="text-[10px] font-bold text-gray-500">AFTER</p>
              <img class="w-full h-16 object-cover rounded-lg border" src="${site.imgAfter}" alt="After" />
            </div>
          </div>
        </div>
      `;
      L.marker([site.lat, site.lng], { icon: afforestationIcon })
        .addTo(markersLayerRef.current)
        .bindPopup(content);
    });

  }, [alerts, reports]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-gray-150 shadow-inner">
      <div ref={mapContainerRef} className="w-full h-[550px] z-10" />
      
      {/* Legend Override Overlay */}
      <div className="absolute bottom-5 left-5 z-20 bg-white/90 backdrop-blur-md px-4 py-3.5 rounded-xl border border-gray-100 shadow-lg text-xs space-y-2 font-inter max-w-[240px]">
        <h6 className="font-bold text-gray-800 uppercase tracking-wider text-[10px] border-b pb-1.5 mb-1.5">Map Legend</h6>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500 border border-red-300 opacity-60 inline-block"></span>
          <span className="text-gray-650 font-medium">Deforestation Alert</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center h-5 w-5 rounded-full bg-amber-500 text-white text-[10px]"><i class="fa-solid fa-volume-high"></i></span>
          <span className="text-gray-650 font-medium">Chainsaw Signal (IoT)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center h-5 w-5 rounded-full bg-emerald-600 text-white text-[10px]"><i class="fa-solid fa-seedling"></i></span>
          <span className="text-gray-650 font-medium">Afforestation Project</span>
        </div>
      </div>
    </div>
  );
}
