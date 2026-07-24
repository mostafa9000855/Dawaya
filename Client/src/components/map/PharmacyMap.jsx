import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Phone, MapPin, Clock, Navigation, CheckCircle, AlertCircle } from 'lucide-react';

// Custom Map Marker Icons using Leaflet divIcon
const createCustomIcon = (color = '#1E88E5', isOpen = true) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: justify;
        justify-content: center;
        color: white;
        font-weight: bold;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.4 4.1 14c-2.8-2.8-2.8-7.4 0-10.2 2.8-2.8 7.4-2.8 10.2 0l6.4 6.4c2.8 2.8 2.8 7.4 0 10.2-2.8 2.8-7.4 2.8-10.2 0z"/><path d="m14 10-4 4"/></svg>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -20]
  });
};

const defaultCenter = [30.0444, 31.2357]; // Cairo center coordinates

export const PharmacyMap = ({ pharmacies = [], selectedPharmacy = null, onSelectPharmacy }) => {
  const samplePharmacies = pharmacies.length > 0 ? pharmacies : [
    {
      _id: 'ph-1',
      name: 'El-Ezaby Pharmacy - Maadi',
      nameAr: 'صيدلية العزبي - المعادي',
      phone: '+201001234567',
      addressAr: 'شارع 9، المعادي، القاهرة',
      location: { lat: 29.9602, lng: 31.2569 },
      isOpen24: true,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80'
    },
    {
      _id: 'ph-2',
      name: 'Seif Pharmacy - Zamalek',
      nameAr: 'صيدلية سيف - الزمالك',
      phone: '+201009876543',
      addressAr: 'شارع 26 يوليو، الزمالك، القاهرة',
      location: { lat: 30.0617, lng: 31.2198 },
      isOpen24: true,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80'
    },
    {
      _id: 'ph-3',
      name: 'Care Pharmacy - Heliopolis',
      nameAr: 'صيدلية الرعاية - مصر الجديدة',
      phone: '+201005554433',
      addressAr: 'شارع الميرغني، مصر الجديدة، القاهرة',
      location: { lat: 30.0891, lng: 31.3287 },
      isOpen24: false,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="w-full h-[450px] lg:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 relative z-0">
      <MapContainer
        center={selectedPharmacy ? [selectedPharmacy.location.lat, selectedPharmacy.location.lng] : defaultCenter}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {samplePharmacies.map((pharmacy) => (
          <Marker
            key={pharmacy._id}
            position={[pharmacy.location.lat, pharmacy.location.lng]}
            icon={createCustomIcon(pharmacy.isOpen24 ? '#43A047' : '#1E88E5')}
            eventHandlers={{
              click: () => onSelectPharmacy && onSelectPharmacy(pharmacy)
            }}
          >
            <Popup className="custom-leaflet-popup">
              <div className="p-1 min-w-[220px] font-arabic text-right">
                <img
                  src={pharmacy.image}
                  alt={pharmacy.nameAr}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                />
                <div className="font-bold text-slate-900 text-sm mb-1">{pharmacy.nameAr || pharmacy.name}</div>
                <div className="text-xs text-slate-600 mb-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                  <span>{pharmacy.addressAr || pharmacy.address}</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                  <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${pharmacy.isOpen24 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {pharmacy.isOpen24 ? 'مفتوح 24 ساعة' : 'مفتوح الآن'}
                  </span>
                  <span className="text-amber-600 font-bold">★ {pharmacy.rating || '4.8'}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default PharmacyMap;
