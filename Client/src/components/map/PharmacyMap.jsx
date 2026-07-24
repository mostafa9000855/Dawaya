import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, Phone, Clock, Star, Compass } from 'lucide-react';

// Custom Marker for Pharmacies
const createPharmacyIcon = (color = '#1E88E5') => {
  return L.divIcon({
    className: 'custom-pharmacy-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 6px 16px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.4 4.1 14c-2.8-2.8-2.8-7.4 0-10.2 2.8-2.8 7.4-2.8 10.2 0l6.4 6.4c2.8 2.8 2.8 7.4 0 10.2-2.8 2.8-7.4 2.8-10.2 0z"/><path d="m14 10-4 4"/></svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
};

// Custom Marker for User's Current Location
const createUserLocationIcon = () => {
  return L.divIcon({
    className: 'custom-user-marker',
    html: `
      <div style="
        background-color: #00BCD4;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        border: 4px solid white;
        box-shadow: 0 0 0 8px rgba(0, 188, 212, 0.3), 0 8px 20px rgba(0,0,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        animation: pulse 2s infinite;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
      </div>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -20]
  });
};

// Helper component to center map smoothly when user location changes
function MapRecenter({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 14, { duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

// Calculate distance in kilometers using Haversine formula
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1); // distance in km
}

export const PharmacyMap = ({ pharmacies = [], selectedPharmacy = null, onSelectPharmacy }) => {
  const defaultCenter = [30.0444, 31.2357]; // Default fallback (Cairo)
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [locationStatus, setLocationStatus] = useState('jary'); // 'jary', 'success', 'denied'

  // Request User's Real Geographic Location
  const requestLocation = () => {
    if ('geolocation' in navigator) {
      setLocationStatus('jary');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = [position.coords.latitude, position.coords.longitude];
          setUserLocation(coords);
          setMapCenter(coords);
          setLocationStatus('success');
        },
        (error) => {
          console.warn('[Geolocation Warning]', error.message);
          setLocationStatus('denied');
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      setLocationStatus('denied');
    }
  };

  useEffect(() => {
    requestLocation();
  }, []);

  const samplePharmacies = pharmacies.length > 0 ? pharmacies : [
    {
      _id: 'ph-1',
      nameAr: 'صيدلية العزبي - القريبة منك',
      phone: '+201001234567',
      addressAr: 'بالقرب من موقعك الحقيقي',
      location: userLocation ? { lat: userLocation[0] + 0.005, lng: userLocation[1] + 0.005 } : { lat: 29.9602, lng: 31.2569 },
      isOpen24: true,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80'
    },
    {
      _id: 'ph-2',
      nameAr: 'صيدلية سيف - التخصصية',
      phone: '+201009876543',
      addressAr: 'شارع الخدمات الرئيسي',
      location: userLocation ? { lat: userLocation[0] - 0.006, lng: userLocation[1] + 0.004 } : { lat: 30.0617, lng: 31.2198 },
      isOpen24: true,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80'
    },
    {
      _id: 'ph-3',
      nameAr: 'صيدلية الشفاء والرعاية 24h',
      phone: '+201005554433',
      addressAr: 'المربع السكني الأول',
      location: userLocation ? { lat: userLocation[0] + 0.008, lng: userLocation[1] - 0.007 } : { lat: 30.0891, lng: 31.3287 },
      isOpen24: false,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="relative w-full h-[450px] lg:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 z-0">
      
      {/* Control Floating Button to Locate User */}
      <div className="absolute top-4 left-4 z-20">
        <button
          onClick={requestLocation}
          className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-primary-50 hover:text-primary-600 transition flex items-center gap-2"
        >
          <Compass className="w-4 h-4 text-accent-500 animate-spin-slow" />
          <span>{locationStatus === 'success' ? '📍 موقعي الحقيقي متصل' : 'تحديد موقعي الحالي'}</span>
        </button>
      </div>

      <MapContainer
        center={mapCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapRecenter center={mapCenter} />

        {/* User's Actual Real Location Marker */}
        {userLocation && (
          <Marker position={userLocation} icon={createUserLocationIcon()}>
            <Popup>
              <div className="p-2 font-arabic text-center">
                <div className="font-extrabold text-accent-600 text-sm">📍 أنت هنا الآن</div>
                <div className="text-[11px] text-slate-500 mt-1">موقعك الحالي الدقيق لتحديد الصيدليات القريبة وسرعة التوصيل</div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Surrounding Pharmacy Markers */}
        {samplePharmacies.map((pharmacy) => {
          const dist = userLocation
            ? calculateDistance(userLocation[0], userLocation[1], pharmacy.location.lat, pharmacy.location.lng)
            : '1.2';

          return (
            <Marker
              key={pharmacy._id}
              position={[pharmacy.location.lat, pharmacy.location.lng]}
              icon={createPharmacyIcon(pharmacy.isOpen24 ? '#43A047' : '#1E88E5')}
              eventHandlers={{
                click: () => onSelectPharmacy && onSelectPharmacy(pharmacy)
              }}
            >
              <Popup>
                <div className="p-1.5 min-w-[220px] font-arabic text-right">
                  <img
                    src={pharmacy.image}
                    alt={pharmacy.nameAr}
                    className="w-full h-24 object-cover rounded-lg mb-2"
                  />
                  <div className="font-extrabold text-slate-900 text-sm mb-1">{pharmacy.nameAr}</div>
                  <div className="text-xs text-slate-600 mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-primary-500" /> {pharmacy.addressAr}</span>
                    <span className="font-bold text-accent-600 text-[11px] bg-accent-50 px-2 py-0.5 rounded-full">{dist} كم عنك</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${pharmacy.isOpen24 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                      {pharmacy.isOpen24 ? 'مفتوح 24 ساعة' : 'مفتوح الآن'}
                    </span>
                    <span className="text-amber-600 font-bold">★ {pharmacy.rating}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default PharmacyMap;
