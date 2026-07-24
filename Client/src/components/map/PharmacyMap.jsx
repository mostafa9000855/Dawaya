import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  Circle,
} from '@react-google-maps/api';
import { Compass, MapPin, Phone, Star, Navigation, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// ─── Map Style: Clean "Soft Medical" theme ─────────────────────────────────
const MAP_STYLES = [
  { elementType: 'geometry', stylers: [{ color: '#f8fafc' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#334155' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#f8fafc' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#1e40af' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#e2e8f0' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#cbd5e1' }] },
  { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#64748b' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#bfdbfe' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#1e40af' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#bfdbfe' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#1d4ed8' }] },
];

const MAP_STYLES_DARK = [
  { elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0f172a' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#334155' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#1e3a5f' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0a1628' }] },
];

// ─── Haversine Distance ─────────────────────────────────────────────────────
function calcDistance(lat1, lon1, lat2, lon2) {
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
const NoApiKeyBanner = () => (
  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl gap-6 p-8 text-center">
    <div className="w-20 h-20 rounded-3xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shadow-lg">
      <AlertCircle className="w-10 h-10 text-amber-500" />
    </div>
    <div className="space-y-2 max-w-sm">
      <h3 className="text-xl font-black text-slate-800 dark:text-white">مطلوب: Google Maps API Key</h3>
      <p className="text-sm text-slate-500">
        لتفعيل خرائط جوجل التفاعلية على هذا الموقع، يجب إضافة مفتاح API في ملف{' '}
        <code className="bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-xs font-mono text-primary-600">
          Client/.env
        </code>
      </p>
      <div className="mt-4 bg-white dark:bg-slate-800 rounded-2xl p-4 text-left border border-slate-200 dark:border-slate-700 shadow-sm">
        <code className="text-xs font-mono text-primary-600 block">
          VITE_GOOGLE_MAPS_API_KEY=<span className="text-emerald-600">AIza...</span>
        </code>
      </div>
    </div>
    <div className="flex flex-col gap-2 text-xs text-slate-500 max-w-sm">
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-primary-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">1</span>
        <span>اذهب إلى <strong>console.cloud.google.com</strong></span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-primary-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">2</span>
        <span>أنشئ مشروعاً جديداً وفعّل خدمة <strong>Maps JavaScript API</strong></span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-primary-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">3</span>
        <span>انسخ المفتاح والصقه في ملف <strong>.env</strong></span>
      </div>
    </div>
  </div>
);

// ─── Main Component ─────────────────────────────────────────────────────────
export const PharmacyMap = ({ pharmacies = [], selectedPharmacy = null, onSelectPharmacy }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const isDark = document.documentElement.classList.contains('dark');

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries: LIBRARIES,
    language: 'ar',
    region: 'EG',
  });

  const [map, setMap] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('idle'); // idle | loading | success | denied
  const [activeMarker, setActiveMarker] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 30.0444, lng: 31.2357 }); // Cairo default

  // Auto-request location on mount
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
        if (map) map.panTo(coords);
      },
      (err) => {
        console.warn('Geolocation error:', err.message);
        setLocationStatus('denied');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }, [map]);

  useEffect(() => {
    requestLocation();
  }, []);

  // Generate nearby demo pharmacies around user if no real data
  const displayPharmacies = pharmacies.length > 0
    ? pharmacies
    : userLocation
    ? [
        { _id: 'ph-1', nameAr: 'صيدلية العزبي القريبة', addressAr: 'على بُعد 350م منك', phone: '+201001234567', location: { lat: userLocation.lat + 0.003, lng: userLocation.lng + 0.004 }, isOpen24: true, rating: 4.9, image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80' },
        { _id: 'ph-2', nameAr: 'صيدلية سيف 24h', addressAr: 'على بُعد 720م منك', phone: '+201009876543', location: { lat: userLocation.lat - 0.005, lng: userLocation.lng + 0.006 }, isOpen24: true, rating: 4.8, image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80' },
        { _id: 'ph-3', nameAr: 'صيدلية الشفاء والرعاية', addressAr: 'على بُعد 1.1 كم منك', phone: '+201005554433', location: { lat: userLocation.lat + 0.007, lng: userLocation.lng - 0.005 }, isOpen24: false, rating: 4.7, image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80' },
        { _id: 'ph-4', nameAr: 'صيدلية الدواء المتخصصة', addressAr: 'على بُعد 1.4 كم منك', phone: '+201112223344', location: { lat: userLocation.lat - 0.008, lng: userLocation.lng - 0.006 }, isOpen24: false, rating: 4.6, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80' },
      ]
    : [
        { _id: 'ph-1', nameAr: 'صيدلية العزبي - المعادي', addressAr: 'شارع 9، المعادي، القاهرة', phone: '+201001234567', location: { lat: 29.9602, lng: 31.2569 }, isOpen24: true, rating: 4.9, image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80' },
        { _id: 'ph-2', nameAr: 'صيدلية سيف - الزمالك', addressAr: 'شارع 26 يوليو، الزمالك، القاهرة', phone: '+201009876543', location: { lat: 30.0617, lng: 31.2198 }, isOpen24: true, rating: 4.8, image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80' },
        { _id: 'ph-3', nameAr: 'صيدلية الرعاية - مصر الجديدة', addressAr: 'شارع الميرغني، مصر الجديدة', phone: '+201005554433', location: { lat: 30.0891, lng: 31.3287 }, isOpen24: false, rating: 4.7, image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80' },
      ];

  // Custom SVG marker icons
  const pharmacyIconOpen = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="52" viewBox="0 0 44 52">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="rgba(0,0,0,0.3)"/>
          </filter>
        </defs>
        <path d="M22 0C10 0 0 9.8 0 22c0 16.5 22 30 22 30s22-13.5 22-30C44 9.8 34 0 22 0z" fill="#16a34a" filter="url(#shadow)"/>
        <circle cx="22" cy="22" r="14" fill="white" opacity="0.2"/>
        <text x="22" y="27" font-family="Arial" font-size="16" fill="white" text-anchor="middle">⚕</text>
      </svg>
    `)}`,
    scaledSize: { width: 44, height: 52 },
    anchor: { x: 22, y: 52 },
  };

  const pharmacyIconClosed = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="44" height="52" viewBox="0 0 44 52">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="rgba(0,0,0,0.3)"/>
          </filter>
        </defs>
        <path d="M22 0C10 0 0 9.8 0 22c0 16.5 22 30 22 30s22-13.5 22-30C44 9.8 34 0 22 0z" fill="#2563eb" filter="url(#shadow)"/>
        <circle cx="22" cy="22" r="14" fill="white" opacity="0.2"/>
        <text x="22" y="27" font-family="Arial" font-size="16" fill="white" text-anchor="middle">⚕</text>
      </svg>
    `)}`,
    scaledSize: { width: 44, height: 52 },
    anchor: { x: 22, y: 52 },
  };

  const userIcon = {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="22" fill="#06b6d4" opacity="0.2"/>
        <circle cx="24" cy="24" r="14" fill="#06b6d4" stroke="white" stroke-width="3"/>
        <circle cx="24" cy="24" r="5" fill="white"/>
      </svg>
    `)}`,
    scaledSize: { width: 48, height: 48 },
    anchor: { x: 24, y: 24 },
  };

  const noApiKey = !apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

  return (
    <div className="relative w-full h-[480px] lg:h-[580px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">

      {/* No API Key Overlay */}
      {noApiKey && <NoApiKeyBanner />}

      {/* Location Status Bar */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <button
          onClick={requestLocation}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl backdrop-blur-xl shadow-xl border text-xs font-bold transition ${
            locationStatus === 'success'
              ? 'bg-emerald-500/90 text-white border-emerald-400'
              : locationStatus === 'loading'
              ? 'bg-blue-500/90 text-white border-blue-400 animate-pulse'
              : locationStatus === 'denied'
              ? 'bg-red-500/90 text-white border-red-400'
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-white border-slate-200 dark:border-slate-600 hover:bg-primary-50 hover:text-primary-600'
          }`}
        >
          {locationStatus === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Compass className="w-4 h-4" />
          )}
          {locationStatus === 'success'
            ? '📍 موقعك الحقيقي محدد'
            : locationStatus === 'loading'
            ? 'جاري تحديد موقعك...'
            : locationStatus === 'denied'
            ? '⚠️ موقع غير متاح — انقر للمحاولة'
            : '📍 تحديد موقعي الحالي'}
        </button>

        {userLocation && (
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200 dark:border-slate-600 rounded-2xl px-3 py-2 text-[11px] text-slate-600 dark:text-slate-300 shadow-lg font-mono">
            {userLocation.lat.toFixed(4)}°N, {userLocation.lng.toFixed(4)}°E
          </div>
        )}
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl p-3 shadow-xl border border-slate-200 dark:border-slate-600 space-y-1.5 text-xs">
        <div className="font-extrabold text-slate-700 dark:text-slate-200 text-[11px] mb-2">خريطة تفاعلية</div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> مفتوح 24 ساعة
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span> مفتوح الآن
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="w-3 h-3 rounded-full bg-cyan-500 inline-block"></span> موقعك الحالي
        </div>
        <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-700">
          Powered by Google Maps
        </div>
      </div>

      {/* Map Loading State */}
      {!isLoaded && !noApiKey && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-900 z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-slate-500 font-medium">جاري تحميل خرائط جوجل...</span>
          </div>
        </div>
      )}

      {/* Load Error */}
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 dark:bg-red-950/30 z-10">
          <div className="text-center space-y-2 p-6">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
            <p className="font-bold text-red-700 dark:text-red-400 text-sm">خطأ في تحميل خرائط جوجل</p>
            <p className="text-xs text-red-500">تأكد من صحة مفتاح API والإنترنت</p>
          </div>
        </div>
      )}

      {/* Google Map */}
      {isLoaded && !noApiKey && (
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={mapCenter}
          zoom={15}
          onLoad={setMap}
          options={{
            styles: isDark ? MAP_STYLES_DARK : MAP_STYLES,
            disableDefaultUI: false,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
            gestureHandling: 'cooperative',
            clickableIcons: false,
          }}
        >
          {/* User Location Marker */}
          {userLocation && (
            <>
              <Marker
                position={userLocation}
                icon={userIcon}
                title="موقعك الحالي"
                zIndex={1000}
              />
              {/* Accuracy radius circle */}
              <Circle
                center={userLocation}
                radius={200}
                options={{
                  strokeColor: '#06b6d4',
                  strokeOpacity: 0.4,
                  strokeWeight: 2,
                  fillColor: '#06b6d4',
                  fillOpacity: 0.08,
                }}
              />
            </>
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
                title={pharmacy.nameAr}
                animation={selectedPharmacy?._id === pharmacy._id ? 1 : undefined} // BOUNCE on select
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
                      dir="rtl"
                      style={{
                        fontFamily: "'Cairo', sans-serif",
                        minWidth: '240px',
                        padding: '4px',
                      }}
                    >
                      <img
                        src={pharmacy.image}
                        alt={pharmacy.nameAr}
                        style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }}
                      />
                      <div style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a', marginBottom: '4px' }}>
                        {pharmacy.nameAr}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        📍 {pharmacy.addressAr}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px' }}>
                        📞 <span style={{ fontFamily: 'monospace' }}>{pharmacy.phone}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '20px',
                          fontWeight: 700,
                          fontSize: '10px',
                          background: pharmacy.isOpen24 ? '#dcfce7' : '#dbeafe',
                          color: pharmacy.isOpen24 ? '#16a34a' : '#1d4ed8',
                        }}>
                          {pharmacy.isOpen24 ? '⏰ خدمة 24 ساعة' : '✅ مفتوح الآن'}
                        </span>
                        <span style={{ color: '#f59e0b', fontWeight: 700 }}>★ {pharmacy.rating}</span>
                        {dist && (
                          <span style={{ color: '#7c3aed', fontWeight: 700, background: '#ede9fe', padding: '3px 8px', borderRadius: '20px', fontSize: '10px' }}>
                            {dist} كم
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
                          padding: '8px',
                          background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                          color: 'white',
                          borderRadius: '10px',
                          textAlign: 'center',
                          fontWeight: 700,
                          fontSize: '12px',
                          textDecoration: 'none',
                        }}
                      >
                        🧭 احصل على الاتجاهات عبر Google Maps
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
