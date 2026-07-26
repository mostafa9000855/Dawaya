import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  Circle,
  Polyline,
  TrafficLayer,
} from '@react-google-maps/api';
import { Compass, MapPin, Phone, Star, Navigation, CheckCircle, AlertCircle, Loader2, Car, Layers } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

// ─── Map Style: Modern Soft Medical Theme ─────────────────────────────────
const MAP_STYLES_LIGHT = [
  { elementType: 'geometry', stylers: [{ color: '#f8fafc' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#334155' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#1e40af' }] },
  { featureType: 'poi', stylers: [{ visibility: 'simplified' }] },
  { featureType: 'poi.medical', stylers: [{ visibility: 'on' }, { color: '#e0f2fe' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#e2e8f0' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#cbd5e1' }] },
  { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#64748b' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#bfdbfe' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#1e40af' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#bfdbfe' }] },
];

const MAP_STYLES_DARK = [
  { elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0f172a' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#334155' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#1e3a5f' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0a1628' }] },
];

// ─── Haversine Distance ─────────────────────────────────────────────────────
function calcDistance(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

const LIBRARIES = ['places', 'geometry'];

// ─── No API Key Fallback ────────────────────────────────────────────────────
const NoApiKeyBanner = ({ isAr }) => (
  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl gap-5 p-6 text-center">
    <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shadow-lg">
      <AlertCircle className="w-8 h-8 text-amber-500" />
    </div>
    <div className="space-y-2 max-w-sm">
      <h3 className="text-lg font-black text-slate-800 dark:text-white">
        {isAr ? 'مطلوب: Google Maps API Key' : 'Required: Google Maps API Key'}
      </h3>
      <p className="text-xs text-slate-500">
        {isAr ? 'لتفعيل الخرائط التفاعلية، أضف المفتاح في ملف' : 'To enable interactive maps, add your key to'} {' '}
        <code className="bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-xs font-mono text-primary-600">
          Client/.env
        </code>
      </p>
      <div className="mt-3 bg-white dark:bg-slate-800 rounded-2xl p-3 text-left border border-slate-200 dark:border-slate-700 shadow-sm">
        <code className="text-xs font-mono text-primary-600 block">
          VITE_GOOGLE_MAPS_API_KEY=<span className="text-emerald-600">AIzaSy...</span>
        </code>
      </div>
    </div>
  </div>
);

// ─── Main PharmacyMap Component ─────────────────────────────────────────────
export const PharmacyMap = ({ pharmacies = [], selectedPharmacy = null, onSelectPharmacy }) => {
  const { lang } = useTheme();
  const isAr = lang === 'ar';
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries: LIBRARIES,
    language: isAr ? 'ar' : 'en',
    region: 'EG',
  });

  const [map, setMap] = useState(null);
  const [showTraffic, setShowTraffic] = useState(false);
  const [filter24Only, setFilter24Only] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('idle');
  const [activeMarker, setActiveMarker] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 29.9602, lng: 31.2569 }); // Default Maadi, Cairo

  // Request high-accuracy geolocation
  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus('denied');
      return;
    }
    setLocationStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(coords);
        setMapCenter(coords);
        setLocationStatus('success');
        if (map) {
          map.panTo(coords);
          map.setZoom(15);
        }
      },
      (err) => {
        console.warn('Geolocation error:', err.message);
        setLocationStatus('denied');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [map]);

  useEffect(() => {
    requestLocation();
  }, []);

  // When selectedPharmacy changes from parent list, pan map to it
  useEffect(() => {
    if (selectedPharmacy && selectedPharmacy.location && map) {
      map.panTo({ lat: selectedPharmacy.location.lat, lng: selectedPharmacy.location.lng });
      map.setZoom(16);
      setActiveMarker(selectedPharmacy._id);
    }
  }, [selectedPharmacy, map]);

  // Demo pharmacies list if none provided
  const defaultPharmacies = [
    {
      _id: 'ph-1',
      name: 'El-Ezaby Pharmacy - Maadi Street 9',
      nameAr: 'صيدلية العزبي - شارع 9 المعادي',
      addressAr: 'شارع 9، المعادي، القاهرة',
      addressEn: 'Street 9, Maadi, Cairo',
      phone: '+201001234567',
      location: { lat: 29.9602, lng: 31.2569 },
      isOpen24: true,
      rating: 4.9,
      reviewCount: 184,
      image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80',
    },
    {
      _id: 'ph-2',
      name: 'Seif Pharmacy - Zamalek',
      nameAr: 'صيدلية سيف - الزمالك',
      addressAr: 'شارع 26 يوليو، الزمالك، القاهرة',
      addressEn: '26th of July St, Zamalek, Cairo',
      phone: '+201009876543',
      location: { lat: 30.0617, lng: 31.2198 },
      isOpen24: true,
      rating: 4.8,
      reviewCount: 142,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80',
    },
    {
      _id: 'ph-3',
      name: 'Care & Cure Pharmacy - Heliopolis',
      nameAr: 'صيدلية الرعاية والشفاء - مصر الجديدة',
      addressAr: 'شارع الميرغني، مصر الجديدة، القاهرة',
      addressEn: 'El-Merghany St, Heliopolis, Cairo',
      phone: '+201005554433',
      location: { lat: 30.0891, lng: 31.3287 },
      isOpen24: false,
      rating: 4.7,
      reviewCount: 96,
      image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80',
    },
    {
      _id: 'ph-4',
      name: 'Misr Pharmacy - New Cairo',
      nameAr: 'صيدليات مصر - التجمع الخامس',
      addressAr: 'شارع التسعين، التجمع الخامس، القاهرة الجديدة',
      addressEn: '90th Street, 5th Settlement, New Cairo',
      phone: '+201112223344',
      location: { lat: 30.0167, lng: 31.4333 },
      isOpen24: true,
      rating: 4.9,
      reviewCount: 210,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80',
    },
  ];

  let rawList = pharmacies.length > 0 ? pharmacies : defaultPharmacies;

  // Generate local pins around user if GPS available
  if (userLocation && pharmacies.length === 0) {
    rawList = [
      { _id: 'ph-loc-1', nameAr: 'صيدلية العزبي (الأقرب إليك)', name: 'El-Ezaby (Nearest to you)', addressAr: 'على بُعد 250م من موقعك', addressEn: '250m from your location', phone: '+201001234567', location: { lat: userLocation.lat + 0.002, lng: userLocation.lng + 0.003 }, isOpen24: true, rating: 4.9, image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80' },
      { _id: 'ph-loc-2', nameAr: 'صيدلية سيف 24h', name: 'Seif Pharmacy 24h', addressAr: 'على بُعد 600م من موقعك', addressEn: '600m from your location', phone: '+201009876543', location: { lat: userLocation.lat - 0.004, lng: userLocation.lng + 0.005 }, isOpen24: true, rating: 4.8, image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80' },
      { _id: 'ph-loc-3', nameAr: 'صيدلية الشفاء المعتمدة', name: 'Al-Shifa Certified Pharmacy', addressAr: 'على بُعد 950م من موقعك', addressEn: '950m from your location', phone: '+201005554433', location: { lat: userLocation.lat + 0.006, lng: userLocation.lng - 0.004 }, isOpen24: false, rating: 4.7, image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80' },
    ];
  }

  const displayPharmacies = filter24Only ? rawList.filter(p => p.isOpen24) : rawList;

  // Custom SVG Markers
  const pharmacyIconOpen = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="46" height="54" viewBox="0 0 46 54">
        <defs>
          <filter id="shd" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="rgba(22,163,74,0.4)"/>
          </filter>
        </defs>
        <path d="M23 0C10.3 0 0 10.3 0 23c0 17.3 23 31 23 31s23-13.7 23-31C46 10.3 35.7 0 23 0z" fill="#16a34a" filter="url(#shd)"/>
        <circle cx="23" cy="23" r="15" fill="white"/>
        <path d="M23 13v20M13 23h20" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/>
      </svg>
    `)}`,
    scaledSize: { width: 46, height: 54 },
    anchor: { x: 23, y: 54 },
  };

  const pharmacyIconClosed = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="46" height="54" viewBox="0 0 46 54">
        <defs>
          <filter id="shd" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="rgba(37,99,235,0.4)"/>
          </filter>
        </defs>
        <path d="M23 0C10.3 0 0 10.3 0 23c0 17.3 23 31 23 31s23-13.7 23-31C46 10.3 35.7 0 23 0z" fill="#2563eb" filter="url(#shd)"/>
        <circle cx="23" cy="23" r="15" fill="white"/>
        <path d="M23 13v20M13 23h20" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>
      </svg>
    `)}`,
    scaledSize: { width: 46, height: 54 },
    anchor: { x: 23, y: 54 },
  };

  const userIcon = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52">
        <circle cx="26" cy="26" r="24" fill="#06b6d4" opacity="0.25"/>
        <circle cx="26" cy="26" r="14" fill="#06b6d4" stroke="white" stroke-width="3.5"/>
        <circle cx="26" cy="26" r="5" fill="white"/>
      </svg>
    `)}`,
    scaledSize: { width: 52, height: 52 },
    anchor: { x: 26, y: 26 },
  };

  const selectedPharmacyObj = displayPharmacies.find(p => p._id === activeMarker);

  const noApiKey = !apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

  return (
    <div className="relative w-full h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">

      {/* Fallback Banner if no key */}
      {noApiKey && <NoApiKeyBanner isAr={isAr} />}

      {/* Floating Control Toolbar */}
      <div className="absolute top-4 right-4 z-20 flex flex-wrap items-center gap-2">
        {/* GPS Button */}
        <button
          onClick={requestLocation}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl backdrop-blur-xl shadow-xl border text-xs font-bold transition ${
            locationStatus === 'success'
              ? 'bg-emerald-500/95 text-white border-emerald-400'
              : locationStatus === 'loading'
              ? 'bg-blue-500/95 text-white border-blue-400 animate-pulse'
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-white border-slate-200 dark:border-slate-600 hover:bg-primary-50'
          }`}
        >
          {locationStatus === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Compass className="w-4 h-4" />}
          {locationStatus === 'success'
            ? (isAr ? '📍 موقعك الحقيقي محدد' : '📍 Real GPS Fixed')
            : (isAr ? '📍 تحديد موقعي' : '📍 Locate Me')}
        </button>

        {/* Traffic Layer Toggle */}
        <button
          onClick={() => setShowTraffic(!showTraffic)}
          className={`flex items-center gap-1.5 px-3 py-2.5 rounded-2xl backdrop-blur-xl shadow-xl border text-xs font-bold transition ${
            showTraffic
              ? 'bg-amber-500 text-white border-amber-400'
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600'
          }`}
          title={isAr ? 'تعتيم حركة المرور الحية' : 'Live Traffic Conditions'}
        >
          <Car className="w-4 h-4" />
          <span>{isAr ? 'المرور المباشر' : 'Traffic'}</span>
        </button>

        {/* 24h Filter Toggle */}
        <button
          onClick={() => setFilter24Only(!filter24Only)}
          className={`flex items-center gap-1.5 px-3 py-2.5 rounded-2xl backdrop-blur-xl shadow-xl border text-xs font-bold transition ${
            filter24Only
              ? 'bg-emerald-600 text-white border-emerald-500'
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600'
          }`}
        >
          <span>🌙</span>
          <span>{isAr ? '24 ساعة فقط' : '24/7 Only'}</span>
        </button>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl p-3 shadow-xl border border-slate-200 dark:border-slate-600 space-y-1.5 text-xs">
        <div className="font-extrabold text-slate-700 dark:text-slate-200 text-[11px] mb-1">
          {isAr ? 'خريطة الصيدليات التفاعلية' : 'Interactive Pharmacy Map'}
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> {isAr ? 'خدمة 24 ساعة' : '24/7 Service'}
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span> {isAr ? 'مفتوح الآن' : 'Open Now'}
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-cyan-500 inline-block"></span> {isAr ? 'موقعك الحقيقي' : 'Your Live Location'}
        </div>
      </div>

      {/* Map Loader */}
      {!isLoaded && !noApiKey && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-900 z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs text-slate-500 font-medium">
              {isAr ? 'جاري تحميل خرائط جوجل اللحظية...' : 'Loading Live Google Maps...'}
            </span>
          </div>
        </div>
      )}

      {/* Google Map Object */}
      {isLoaded && !noApiKey && (
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={mapCenter}
          zoom={14}
          onLoad={setMap}
          options={{
            styles: document.documentElement.classList.contains('dark') ? MAP_STYLES_DARK : MAP_STYLES_LIGHT,
            disableDefaultUI: false,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            gestureHandling: 'cooperative',
          }}
        >
          {/* Traffic Layer Overlay */}
          {showTraffic && <TrafficLayer />}

          {/* User Location Marker & Circle */}
          {userLocation && (
            <>
              <Marker position={userLocation} icon={userIcon} title={isAr ? 'موقعك الحالي' : 'Your Location'} zIndex={1000} />
              <Circle
                center={userLocation}
                radius={250}
                options={{
                  strokeColor: '#06b6d4',
                  strokeOpacity: 0.5,
                  strokeWeight: 2,
                  fillColor: '#06b6d4',
                  fillOpacity: 0.1,
                }}
              />
            </>
          )}

          {/* Route line connecting User to Selected Pharmacy */}
          {userLocation && selectedPharmacyObj && (
            <Polyline
              path={[
                userLocation,
                { lat: selectedPharmacyObj.location.lat, lng: selectedPharmacyObj.location.lng },
              ]}
              options={{
                strokeColor: '#2563eb',
                strokeOpacity: 0.8,
                strokeWeight: 4,
                geodesic: true,
              }}
            />
          )}

          {/* Pharmacy Markers */}
          {displayPharmacies.map((pharmacy) => {
            const dist = userLocation
              ? calcDistance(userLocation.lat, userLocation.lng, pharmacy.location.lat, pharmacy.location.lng)
              : null;

            return (
              <Marker
                key={pharmacy._id}
                position={{ lat: pharmacy.location.lat, lng: pharmacy.location.lng }}
                icon={pharmacy.isOpen24 ? pharmacyIconOpen : pharmacyIconClosed}
                title={isAr ? pharmacy.nameAr : pharmacy.name}
                animation={selectedPharmacy?._id === pharmacy._id ? 1 : undefined}
                onClick={() => {
                  setActiveMarker(pharmacy._id);
                  onSelectPharmacy && onSelectPharmacy(pharmacy);
                }}
              >
                {/* InfoWindow Popup */}
                {activeMarker === pharmacy._id && (
                  <InfoWindow
                    position={{ lat: pharmacy.location.lat, lng: pharmacy.location.lng }}
                    onCloseClick={() => setActiveMarker(null)}
                    options={{ pixelOffset: { width: 0, height: -50 } }}
                  >
                    <div
                      dir={isAr ? 'rtl' : 'ltr'}
                      style={{
                        fontFamily: "'Cairo', 'Plus Jakarta Sans', sans-serif",
                        minWidth: '250px',
                        padding: '4px',
                      }}
                    >
                      <img
                        src={pharmacy.image}
                        alt={pharmacy.name}
                        style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '12px', marginBottom: '10px' }}
                      />
                      <div style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a', marginBottom: '4px' }}>
                        {isAr ? pharmacy.nameAr : pharmacy.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '6px' }}>
                        📍 {isAr ? pharmacy.addressAr : (pharmacy.addressEn || pharmacy.addressAr)}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px' }}>
                        📞 <span style={{ fontFamily: 'monospace' }}>{pharmacy.phone}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '6px', fontSize: '11px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '20px',
                          fontWeight: 700,
                          fontSize: '10px',
                          background: pharmacy.isOpen24 ? '#dcfce7' : '#dbeafe',
                          color: pharmacy.isOpen24 ? '#16a34a' : '#1d4ed8',
                        }}>
                          {pharmacy.isOpen24 ? (isAr ? '⏰ خدمة 24 ساعة' : '24/7 Open') : (isAr ? '✅ مفتوح الآن' : 'Open Now')}
                        </span>
                        <span style={{ color: '#f59e0b', fontWeight: 700 }}>★ {pharmacy.rating}</span>
                        {dist && (
                          <span style={{ color: '#7c3aed', fontWeight: 700, background: '#ede9fe', padding: '3px 8px', borderRadius: '20px', fontSize: '10px' }}>
                            {dist} {isAr ? 'كم' : 'km'}
                          </span>
                        )}
                      </div>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${pharmacy.location.lat},${pharmacy.location.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'block',
                          marginTop: '10px',
                          padding: '9px',
                          background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                          color: 'white',
                          borderRadius: '10px',
                          textAlign: 'center',
                          fontWeight: 700,
                          fontSize: '12px',
                          textDecoration: 'none',
                        }}
                      >
                        🧭 {isAr ? 'احصل على الاتجاهات المباشرة' : 'Get Live Google Maps Directions'}
                      </a>
                    </div>
                  </InfoWindow>
                )}
              </Marker>
            );
          })}
        </GoogleMap>
      )}
    </div>
  );
};

export default PharmacyMap;
