import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';

interface EmergencyScreenProps {
  onCancel: () => void;
}

const EmergencyScreen: React.FC<EmergencyScreenProps> = ({ onCancel }) => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [sharingLocation, setSharingLocation] = useState(true);
  const [emergencyType, setEmergencyType] = useState<string>('');

  const emergencyTypes = [
    '🚨 Asalto en Progreso',
    '⚠️ Asesinato',
    '🔥 Incendio',
    '🚑 Emergencia Médica',
    '🏚️ Violencia Doméstica',
    '🚗 Accidente de Tránsito',
    '💊 Intoxicación',
    '🌊 Inundación'
  ];

  useEffect(() => {
    let watchId: number | null = null;

    if (sharingLocation && navigator.geolocation) {
      // Obtener ubicación inicial
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          setLocationError('No se pudo obtener la ubicación. Verifica los permisos.');
          console.error('Geolocation error:', error);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );

      // Rastrear ubicación en tiempo real
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Watch position error:', error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }

    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [sharingLocation]);

  const handleCancel = () => {
    setSharingLocation(false);
    setTimeout(() => {
      onCancel();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[100] min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-red-950 to-slate-950">
      <div className="absolute inset-0 bg-red-600/10 animate-pulse pointer-events-none"></div>
      
      <GlassCard className="w-full max-w-2xl border-red-500/50 relative z-10">
        <div className="text-center space-y-6">
          {/* Header de Emergencia */}
          <div className="animate-pulse">
            <div className="text-6xl mb-4">🚨</div>
            <h1 className="text-4xl font-extrabold text-red-500 mb-2">
              EMERGENCIA ACTIVADA
            </h1>
            <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-4 mb-4">
              <p className="text-white text-xl font-bold">
                🚓 PATRULLA EN CAMINO
              </p>
              <p className="text-red-300 text-sm mt-2">
                Está siendo tomado en cuenta como PRIORIDAD ALTA
              </p>
            </div>
          </div>

          {/* Selector de Tipo de Emergencia */}
          <div className="space-y-3">
            <label className="text-white font-semibold text-lg block">
              Tipo de Emergencia:
            </label>
            <div className="grid grid-cols-2 gap-3">
              {emergencyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setEmergencyType(type)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 text-sm font-semibold ${
                    emergencyType === type
                      ? 'bg-red-600 border-red-400 text-white scale-105'
                      : 'bg-slate-800/60 border-slate-600 text-slate-300 hover:bg-slate-700/80'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            {emergencyType && (
              <div className="mt-4 p-3 bg-red-900/30 border border-red-500/50 rounded-lg animate-fade-in">
                <p className="text-white font-bold">
                  Emergencia reportada: {emergencyType}
                </p>
              </div>
            )}
          </div>

          {/* Información de Ubicación */}
          <div className="bg-slate-900/70 border-2 border-sky-500/50 rounded-lg p-5 space-y-3">
            <h3 className="text-sky-400 font-bold text-lg flex items-center justify-center gap-2">
              📍 Ubicación en Tiempo Real
            </h3>
            {sharingLocation ? (
              <>
                {location ? (
                  <div className="space-y-2 text-left">
                    <div className="bg-slate-800/60 p-3 rounded-lg">
                      <p className="text-slate-300 text-sm">
                        <span className="font-semibold text-white">Latitud:</span> {location.lat.toFixed(6)}
                      </p>
                      <p className="text-slate-300 text-sm">
                        <span className="font-semibold text-white">Longitud:</span> {location.lng.toFixed(6)}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-emerald-400 animate-pulse">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                      <span className="text-sm font-semibold">
                        Compartiendo ubicación activamente
                      </span>
                    </div>
                  </div>
                ) : locationError ? (
                  <p className="text-red-400">{locationError}</p>
                ) : (
                  <div className="flex items-center justify-center gap-2 text-yellow-400">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-400"></div>
                    <span className="text-sm">Obteniendo ubicación GPS...</span>
                  </div>
                )}
              </>
            ) : (
              <p className="text-slate-400">Ubicación desactivada</p>
            )}
          </div>

          {/* Información Adicional */}
          <div className="bg-amber-900/30 border border-amber-500/50 rounded-lg p-4">
            <p className="text-amber-200 text-sm">
              ⚠️ <strong>IMPORTANTE:</strong> Mantenga la calma. Las autoridades han sido notificadas
              y están en camino a su ubicación. No cierre esta ventana hasta que llegue la ayuda.
            </p>
          </div>

          {/* Botón de Cancelar */}
          <div className="pt-4 border-t-2 border-slate-700">
            <p className="text-slate-400 text-sm mb-4">
              Si la situación ha sido resuelta y desea cancelar:
            </p>
            <FuturisticButton 
              onClick={handleCancel}
              variant="secondary"
              className="bg-slate-700 hover:bg-slate-600"
            >
              Cancelar Emergencia
            </FuturisticButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default EmergencyScreen;