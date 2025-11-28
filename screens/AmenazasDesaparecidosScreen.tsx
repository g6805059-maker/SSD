import React, { useState, useRef } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import { User } from '../types';

// ==================== TIPOS ====================
interface MostWanted {
  id: string;
  nombre: string;
  alias: string;
  delitoPrincipal: string;
  descripcion: string;
  foto: string;
  ultimaUbicacion: string;
  recompensa?: number;
  nivel: 'CRITICO' | 'ALTO' | 'MEDIO';
  zona: number;
  ciudad: string;
  fechaCaptura?: string;
  caracteristicas: string[];
}

interface PersonaDesaparecida {
  id: string;
  nombre: string;
  foto: string;
  fechaDesaparicion: string;
  ultimaUbicacion: string;
  edad: number;
  caracteristicas: string[];
  rasgosDistintivos: string;
  contactoFamilia: string;
  ciudad: string;
  zona: number;
  diasDesaparecido: number;
}

// ==================== DATOS MOCK ====================
const generateMostWanted = (): MostWanted[] => [
  {
    id: 'wanted-1',
    nombre: 'Ricardo Andrés Morales',
    alias: 'El Cicatrón',
    delitoPrincipal: 'Extorsión y Amenazas',
    descripcion: 'Líder de red de extorsionistas operando en sectores comerciales',
    foto: 'https://picsum.photos/400/400?random=1',
    ultimaUbicacion: 'Av. Quito y 9 de Octubre',
    recompensa: 15000,
    nivel: 'CRITICO',
    zona: 8,
    ciudad: 'Guayaquil',
    fechaCaptura: '2026-10-15',
    caracteristicas: ['Hombre', '43 años', 'Mestizo', 'Cicatriz prominente en rostro']
  },
  {
    id: 'wanted-2',
    nombre: 'Martha Lucía Benítez',
    alias: 'La Abuela',
    delitoPrincipal: 'Estafa y Fraude',
    descripcion: 'Líder de red de estafas telefónicas dirigida a adultos mayores',
    foto: 'https://picsum.photos/400/400?random=2',
    ultimaUbicacion: 'Kennedy Norte',
    recompensa: 12000,
    nivel: 'ALTO',
    zona: 8,
    ciudad: 'Guayaquil',
    fechaCaptura: '2026-10-12',
    caracteristicas: ['Mujer', '65 años', 'Blanca', 'Cabello canoso']
  },
  {
    id: 'wanted-3',
    nombre: 'Kevin Stalin Ordóñez',
    alias: 'El Loco',
    delitoPrincipal: 'Agresión con Arma Blanca',
    descripcion: 'Múltiples ataques violentos aleatorios en vía pública, estado mental alterado',
    foto: 'https://picsum.photos/400/400?random=3',
    ultimaUbicacion: 'Urdesa Central',
    recompensa: 8000,
    nivel: 'CRITICO',
    zona: 8,
    ciudad: 'Guayaquil',
    fechaCaptura: '2026-10-10',
    caracteristicas: ['Hombre', '20 años', 'Mestizo', 'Comportamiento errático']
  },
];

const generateDesaparecidos = (): PersonaDesaparecida[] => [
  {
    id: 'missing-1',
    nombre: 'Mateo Alejandro Vera',
    foto: 'https://picsum.photos/400/400?random=4',
    fechaDesaparicion: '2026-10-20',
    ultimaUbicacion: 'Parque de la Kennedy',
    edad: 7,
    caracteristicas: ['Niño', 'Piel morena', 'Cabello negro corto', 'Ojos marrones'],
    rasgosDistintivos: 'Lleva camiseta de rayas azules, zapatos deportivos rojos',
    contactoFamilia: '+593 999-123-456',
    ciudad: 'Guayaquil',
    zona: 8,
    diasDesaparecido: 2
  },
  {
    id: 'missing-2',
    nombre: 'Samuel David Torres',
    foto: 'https://picsum.photos/400/400?random=5',
    fechaDesaparicion: '2026-10-18',
    ultimaUbicacion: 'Centro Comercial San Marino',
    edad: 8,
    caracteristicas: ['Niño', 'Piel blanca', 'Cabello castaño claro', 'Ojos verdes'],
    rasgosDistintivos: 'Pecas en la nariz, lleva mochila escolar color verde',
    contactoFamilia: '+593 987-654-321',
    ciudad: 'Guayaquil',
    zona: 8,
    diasDesaparecido: 4
  },
  {
    id: 'missing-3',
    nombre: 'Elena Mercedes Villacrés',
    foto: 'https://picsum.photos/400/400?random=6',
    fechaDesaparicion: '2026-10-15',
    ultimaUbicacion: 'Hospital Luis Vernaza',
    edad: 80,
    caracteristicas: ['Mujer adulta mayor', 'Piel blanca', 'Cabello blanco', 'Ojos azules'],
    rasgosDistintivos: 'Usa lentes, sufre de demencia senil, lleva pulsera médica plateada',
    contactoFamilia: '+593 991-111-222',
    ciudad: 'Guayaquil',
    zona: 8,
    diasDesaparecido: 7
  },
];

// ==================== COMPONENTE CARRUSEL ====================
const CardCarousel: React.FC<{
  items: MostWanted[] | PersonaDesaparecida[];
  type: 'wanted' | 'missing';
  userZona: number;
  userCity: string;
  onReport: (item: any) => void;
}> = ({ items, type, userZona, userCity, onReport }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reportedIds, setReportedIds] = useState<string[]>([]);
  const touchStartRef = useRef<number | null>(null);

  const filteredItems = items.filter(
    item => item.zona === userZona && item.ciudad.toLowerCase() === userCity.toLowerCase()
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStartRef.current - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentIndex(prev => (prev + 1) % filteredItems.length);
      } else {
        setCurrentIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    }
    touchStartRef.current = null;
  };

  const handleReport = () => {
    const current = filteredItems[currentIndex];
    setReportedIds([...reportedIds, current.id]);
    onReport(current);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % filteredItems.length);
  };

  if (filteredItems.length === 0) {
    return (
      <GlassCard className="text-center py-16">
        <p className="text-slate-400 text-lg">✅ No hay {type === 'wanted' ? 'buscados' : 'desaparecidos'} en tu zona actualmente</p>
      </GlassCard>
    );
  }

  const current = filteredItems[currentIndex];
  const isWanted = type === 'wanted';
  const isReported = reportedIds.includes(current.id);
  const currentPhoto = isWanted ? (current as MostWanted).foto : (current as PersonaDesaparecida).foto;

  return (
    <div className="space-y-4">
      {/* Card Principal */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl overflow-hidden border-2 border-slate-700 cursor-grab active:cursor-grabbing"
      >
        {/* Foto - Contenedor optimizado */}
        <div className="relative w-full aspect-square bg-slate-800 overflow-hidden flex items-center justify-center md:aspect-video">
            <img 
              src={currentPhoto}
              alt={isWanted ? (current as MostWanted).nombre : (current as PersonaDesaparecida).nombre}
              className="w-full h-full object-cover object-center"
            />
          
          {/* Badges */}
          {isWanted && (
            <div className="absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-bold bg-opacity-90 backdrop-blur-md z-10" style={{
              backgroundColor: (current as MostWanted).nivel === 'CRITICO' ? 'rgba(220, 38, 38, 0.9)' :
                               (current as MostWanted).nivel === 'ALTO' ? 'rgba(249, 115, 22, 0.9)' :
                               'rgba(234, 179, 8, 0.9)',
              color: 'white'
            }}>
              {(current as MostWanted).nivel}
            </div>
          )}

          {isWanted && (current as MostWanted).recompensa && (
            <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-emerald-600/90 text-white text-sm font-bold backdrop-blur-md z-10">
              💰 ${(current as MostWanted).recompensa?.toLocaleString()}
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-4">
          {isWanted ? (
            <>
              <div>
                <p className="text-sm text-slate-400">Nombre / Alias</p>
                <h3 className="text-2xl font-bold text-white">{(current as MostWanted).nombre}</h3>
                <p className="text-lg text-sky-400 font-semibold">"{(current as MostWanted).alias}"</p>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                <p className="text-sm text-slate-400 font-semibold">Delito Principal</p>
                <p className="font-bold text-red-400 text-lg">{(current as MostWanted).delitoPrincipal}</p>
                <p className="text-sm text-slate-300 mt-2">{(current as MostWanted).descripcion}</p>
              </div>

              <div>
                <p className="text-sm text-slate-400 font-semibold">📍 Última Ubicación Conocida</p>
                <p className="text-white font-bold text-lg">{(current as MostWanted).ultimaUbicacion}</p>
              </div>

              <div>
                <p className="text-sm text-slate-400 font-semibold mb-2">Características</p>
                <div className="flex flex-wrap gap-2">
                  {(current as MostWanted).caracteristicas.map((c, i) => (
                    <span key={i} className="bg-slate-700 text-slate-200 text-sm px-3 py-1 rounded-full">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-sm text-slate-400">Nombre</p>
                <h3 className="text-2xl font-bold text-white">{(current as PersonaDesaparecida).nombre}</h3>
                <p className="text-base text-slate-400">{(current as PersonaDesaparecida).edad} años</p>
              </div>

              <div className={`border-l-4 pl-4 py-3 rounded ${
                (current as PersonaDesaparecida).diasDesaparecido > 7 ? 'border-red-600 bg-red-900/30' :
                (current as PersonaDesaparecida).diasDesaparecido > 3 ? 'border-orange-600 bg-orange-900/30' :
                'border-yellow-600 bg-yellow-900/30'
              }`}>
                <p className="text-base font-bold">
                  ⏰ {(current as PersonaDesaparecida).diasDesaparecido} día{(current as PersonaDesaparecida).diasDesaparecido > 1 ? 's' : ''} desaparecido
                </p>
                <p className="text-sm text-slate-300">{(current as PersonaDesaparecida).fechaDesaparicion}</p>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
                <p className="text-sm text-slate-400 font-semibold">Rasgos Distintivos</p>
                <p className="text-white mt-2">{(current as PersonaDesaparecida).rasgosDistintivos}</p>
              </div>

              <div>
                <p className="text-sm text-slate-400 font-semibold">📍 Última Ubicación Conocida</p>
                <p className="text-white font-bold">{(current as PersonaDesaparecida).ultimaUbicacion}</p>
              </div>

              <div className="bg-emerald-900/40 border border-emerald-500/60 p-3 rounded-lg">
                <p className="text-sm text-emerald-300">
                  📞 Contacto Familia: <span className="font-bold">{(current as PersonaDesaparecida).contactoFamilia}</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navegación */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="w-12 h-12 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition font-bold text-xl"
        >
          ◀
        </button>
        <p className="text-sm text-slate-400 font-semibold">
          {currentIndex + 1} de {filteredItems.length}
        </p>
        <button
          onClick={handleNext}
          className="w-12 h-12 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition font-bold text-xl"
        >
          ▶
        </button>
      </div>

      {/* Botón de Reporte */}
      {!isReported ? (
        <FuturisticButton 
          onClick={handleReport}
          className={isWanted ? '!bg-red-600 hover:!bg-red-700' : '!bg-sky-600 hover:!bg-sky-700'}
        >
          {isWanted ? '🚨 Lo Vi / Reportar Ubicación' : '👁️ Creo Haberlo Visto'}
        </FuturisticButton>
      ) : (
        <div className="p-4 bg-emerald-900/60 border border-emerald-500 rounded-lg text-center">
          <p className="text-emerald-300 font-bold text-lg">✅ Reporte Enviado</p>
          <p className="text-emerald-200 text-sm mt-1">Gracias por ayudar a tu comunidad</p>
        </div>
      )}
    </div>
  );
};

// ==================== MODAL DE REPORTE ====================
const ReportModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  reportedPerson: any;
  type: 'wanted' | 'missing';
  onSubmit: (location: string, notes: string) => void;
}> = ({ isOpen, onClose, reportedPerson, type, onSubmit }) => {
  const [reportLocation, setReportLocation] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [isLoadingGPS, setIsLoadingGPS] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGetLocation = () => {
    setIsLoadingGPS(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setReportLocation(
            `Lat: ${position.coords.latitude.toFixed(5)}, Lon: ${position.coords.longitude.toFixed(5)}`
          );
          setIsLoadingGPS(false);
        },
        () => {
          alert('No se pudo obtener la ubicación GPS');
          setIsLoadingGPS(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      alert('Geolocalización no disponible');
      setIsLoadingGPS(false);
    }
  };

  const handleSubmitReport = () => {
    if (!reportLocation.trim()) {
      alert('Por favor proporcione su ubicación');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Reporte enviado:', {
        person: reportedPerson.id,
        location: reportLocation,
        notes: reportNotes,
        timestamp: new Date().toISOString(),
      });
      onSubmit(reportLocation, reportNotes);
      setReportLocation('');
      setReportNotes('');
      setIsSubmitting(false);
      onClose();
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
      <GlassCard className="w-full max-w-md max-h-96 overflow-y-auto">
        <h2 className="text-2xl font-bold text-sky-400 mb-4">
          {type === 'wanted' ? '📍 Reportar Ubicación' : '👁️ Información del Avistamiento'}
        </h2>

        <div className="bg-slate-800/60 border border-slate-600 p-3 rounded-lg mb-4">
          <p className="text-sm text-slate-400">
            {type === 'wanted' ? 'Buscado/a:' : 'Persona:'}
          </p>
          <p className="text-white font-bold">
            {type === 'wanted' 
              ? `${(reportedPerson as MostWanted).nombre}`
              : (reportedPerson as PersonaDesaparecida).nombre}
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              📍 Su Ubicación Actual (Obligatorio)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={reportLocation}
                onChange={(e) => setReportLocation(e.target.value)}
                placeholder="Ingrese ubicación..."
                className="flex-1 bg-slate-900/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                onClick={handleGetLocation}
                disabled={isLoadingGPS}
                className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-semibold disabled:opacity-50 transition"
              >
                {isLoadingGPS ? '⏳' : '📡'}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              📝 Notas Adicionales (Opcional)
            </label>
            <textarea
              value={reportNotes}
              onChange={(e) => setReportNotes(e.target.value)}
              placeholder="Ej: Hace 5 minutos, iba con otra persona..."
              className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm resize-none h-16 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <FuturisticButton 
            onClick={handleSubmitReport}
            loading={isSubmitting}
            className={type === 'wanted' ? '!bg-red-600 hover:!bg-red-700' : '!bg-sky-600 hover:!bg-sky-700'}
          >
            {type === 'wanted' ? '🚨 Enviar Reporte' : '📤 Enviar Información'}
          </FuturisticButton>
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
          >
            Cancelar
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-3 text-center">
          🔒 Tu identidad permanece anónima
        </p>
      </GlassCard>
    </div>
  );
};

// ==================== COMPONENTE PRINCIPAL ====================
interface AmenazasDesaparecidosScreenProps {
  user: User;
}

const AmenazasDesaparecidosScreen: React.FC<AmenazasDesaparecidosScreenProps> = ({ user }) => {
  const [tab, setTab] = useState<'wanted' | 'missing'>('wanted');
  const [mostWanted] = useState<MostWanted[]>(generateMostWanted());
  const [desaparecidos] = useState<PersonaDesaparecida[]>(generateDesaparecidos());
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportedPerson, setReportedPerson] = useState<any | null>(null);

  const userZona = user.zonaPolicial || 8;
  const userCity = user.ciudad || 'Guayaquil';

  const handleReport = (person: any) => {
    setReportedPerson(person);
    setShowReportModal(true);
  };

  const handleReportSubmit = (location: string, notes: string) => {
    console.log('Reporte procesado:', { location, notes, person: reportedPerson.id });
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 space-y-6 pb-28">
      {/* Header */}
      <header className="text-center sticky top-4 z-40 bg-slate-950/80 backdrop-blur-md py-4 px-4 rounded-xl border border-slate-800">
        <h1 className="text-3xl font-extrabold text-sky-500 tracking-wider">⚠️ AMENAZAS ACTIVAS</h1>
        <p className="text-slate-400 mt-2">{userCity} • Zona {userZona}</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-900/60 rounded-lg p-2 border border-slate-700">
        <button
          onClick={() => setTab('wanted')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold text-lg transition duration-300 ${
            tab === 'wanted' 
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/50' 
              : 'text-slate-300 hover:text-white'
          }`}
        >
          🔴 Buscados
        </button>
        <button
          onClick={() => setTab('missing')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold text-lg transition duration-300 ${
            tab === 'missing' 
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/50' 
              : 'text-slate-300 hover:text-white'
          }`}
        >
          🔵 Desaparecidos
        </button>
      </div>

      {/* Content */}
      <CardCarousel
        items={tab === 'wanted' ? mostWanted : desaparecidos}
        type={tab}
        userZona={userZona}
        userCity={userCity}
        onReport={handleReport}
      />

      {/* Info Box */}
      <GlassCard className={`!p-4 border-l-4 ${
        tab === 'wanted' 
          ? 'border-l-red-600 !bg-red-900/20' 
          : 'border-l-sky-600 !bg-sky-900/20'
      }`}>
        <p className={`text-sm leading-relaxed ${tab === 'wanted' ? 'text-red-300' : 'text-sky-300'}`}>
          {tab === 'wanted' 
            ? '💡 Tu información es anónima y podría salvar vidas. Las recompensas son reales cuando hay captura verificada.'
            : '💡 Cualquier información, por pequeña que sea, podría ayudar a encontrar a esta persona. Comparte con tu red.'}
        </p>
      </GlassCard>

      {/* Modal de Reporte */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        reportedPerson={reportedPerson}
        type={tab}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
};

export default AmenazasDesaparecidosScreen;