
import React, { useState, Suspense } from 'react';
import BottomNav from './components/BottomNav';
import LoginScreen from './screens/LoginScreen';
import MapScreen from './screens/MapScreen';
import AmenazasDesaparecidosScreen from './screens/AmenazasDesaparecidosScreen';
import ReportScreen from './screens/ReportScreen';
import HistoryScreen from './screens/HistoryScreen';
import VoteScreen from './screens/VoteScreen';
import UserScreen from './screens/UserScreen';
import EmergencyScreen from './screens/EmergencyScreen';
import { User, Screen, AdminEntity, EmpresaEntity } from './types';
import { Admin, Empresa } from './services/authEmpresas';

// Lazy Load Admin & Enterprise Screens to keep user app light
const AdminLoginScreen = React.lazy(() => import('./screens/AdminLoginScreen'));
const AdminDashboard = React.lazy(() => import('./screens/AdminDashboard'));
const EmpresaLoginScreen = React.lazy(() => import('./screens/EmpresaLoginScreen'));
const EmpresaDashboard = React.lazy(() => import('./screens/EmpresaDashboard'));

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.UserLogin);
  const [user, setUser] = useState<User | null>(null);
  
  // Separate states for Admin/Enterprise to avoid type conflicts
  const [adminUser, setAdminUser] = useState<AdminEntity | null>(null);
  const [empresaUser, setEmpresaUser] = useState<EmpresaEntity | null>(null);
  
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleUserLogin = (userData: User) => {
    setUser(userData);
    setActiveScreen(Screen.Mapa);
  };

  const handleAdminLogin = (adminData: AdminEntity) => {
    setAdminUser(adminData);
    setActiveScreen(Screen.AdminDashboard);
  };

  const handleEmpresaLogin = (empresaData: EmpresaEntity) => {
    setEmpresaUser(empresaData);
    setActiveScreen(Screen.EmpresaDashboard);
  };

  const handleLogout = () => {
    setUser(null);
    setAdminUser(null);
    setEmpresaUser(null);
    setActiveScreen(Screen.UserLogin);
  };

  const LoadingFallback = () => (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
    </div>
  );

  const renderScreen = () => {
    switch (activeScreen) {
      // === CORPORATE SCREENS (LAZY LOADED) ===
      case Screen.AdminLogin:
        return (
          <Suspense fallback={<LoadingFallback />}>
            <AdminLoginScreen onLogin={handleAdminLogin} onBack={() => setActiveScreen(Screen.UserLogin)} showToast={showToast} />
          </Suspense>
        );
      case Screen.AdminDashboard:
        return adminUser ? (
          <Suspense fallback={<LoadingFallback />}>
            <AdminDashboard admin={adminUser} onLogout={handleLogout} showToast={showToast} />
          </Suspense>
        ) : null;

      case Screen.EmpresaLogin:
        return (
           <Suspense fallback={<LoadingFallback />}>
             <EmpresaLoginScreen onLogin={handleEmpresaLogin} onBack={() => setActiveScreen(Screen.UserLogin)} showToast={showToast} />
           </Suspense>
        );
      case Screen.EmpresaDashboard:
        return empresaUser ? (
           <Suspense fallback={<LoadingFallback />}>
             <EmpresaDashboard empresa={empresaUser} onLogout={handleLogout} showToast={showToast} />
           </Suspense>
        ) : null;

      // === USER SCREENS ===
      case Screen.UserLogin:
        return <LoginScreen onLogin={handleUserLogin} onNavigate={setActiveScreen} showToast={showToast} />;
      case Screen.Mapa:
        return user ? <MapScreen user={user} /> : null;
      case Screen.Amenazas:
        return user ? <AmenazasDesaparecidosScreen user={user} /> : null;
      case Screen.Reportar:
        return <ReportScreen />;
      case Screen.Historial:
        return <HistoryScreen />;
      case Screen.Votacion:
        return <VoteScreen />;
      case Screen.Usuario:
        return user ? <UserScreen user={user} onLogout={handleLogout} /> : null;
      default:
        return <LoginScreen onLogin={handleUserLogin} onNavigate={setActiveScreen} showToast={showToast} />;
    }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen relative font-sans">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-[200] px-6 py-3 rounded-lg shadow-2xl animate-fade-in ${
            toast.type === 'success' ? 'bg-emerald-600' : toast.type === 'error' ? 'bg-red-600' : 'bg-sky-600'
        }`}>
            <span className="font-bold">{toast.msg}</span>
        </div>
      )}

      {/* Emergency Button (SOS) - Only visible if logged in as CITIZEN */}
      {user && !isEmergencyActive && !adminUser && !empresaUser && (
        <button
          onClick={() => setIsEmergencyActive(true)}
          className="fixed bottom-20 right-4 z-[90] w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.7)] flex items-center justify-center transition-transform hover:scale-110 active:scale-95 border-4 border-red-800 animate-pulse"
        >
            <span className="font-extrabold text-white text-lg">SOS</span>
        </button>
      )}

      {/* Main Content */}
      <main className="h-screen w-full overflow-y-auto">
        {renderScreen()}
      </main>

      {/* Emergency Overlay */}
      {isEmergencyActive && (
        <EmergencyScreen onCancel={() => setIsEmergencyActive(false)} />
      )}

      {/* Bottom Nav - Only for logged in CITIZENS */}
      {user && !isEmergencyActive && !adminUser && !empresaUser && (
        <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      )}
    </div>
  );
};

export default App;
