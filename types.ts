
export enum Screen {
  Mapa = 'MAPA',
  Amenazas = 'AMENAZAS',
  Reportar = 'REPORTAR',
  Historial = 'HISTORIAL',
  Votacion = 'VOTACION',
  Usuario = 'USUARIO',
  UserLogin = 'USER_LOGIN',
  Emergency = 'EMERGENCY',
  // New Screens
  AdminLogin = 'ADMIN_LOGIN',
  AdminDashboard = 'ADMIN_DASHBOARD',
  EmpresaLogin = 'EMPRESA_LOGIN',
  EmpresaDashboard = 'EMPRESA_DASHBOARD'
}

export interface User {
  id: string;
  username: string;
  nombre: string;
  zonaPolicial: number;
  ciudad: string;
  email?: string;
  avatar?: string;
  role: 'user' | 'admin' | 'officer';
}

export interface Report {
  id: string;
  type: string;
  description: string;
  location: string;
  timestamp: string;
  status: 'pendiente' | 'en_proceso' | 'resuelto';
  aiAnalysis?: string;
  severity?: 'baja' | 'media' | 'alta' | 'critica';
}

export interface VoteOption {
  id: string;
  label: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: VoteOption[];
  userVoted?: string; // option id
}

// === NEW INTERFACES ===

export interface AdminEntity {
  id: string;
  usuario: string;
  rol: 'admin';
}

export interface EmpresaEntity {
  id: string;
  nombre: string;
  usuario: string;
  contacto?: string;
  correo?: string;
  telefono?: string;
  zonas_autorizadas: number[];
  estado: 'activo' | 'inactivo';
}

export interface ReporteEmpresarial {
  id: string;
  empresa_id: string;
  tipo: string;
  descripcion: string;
  ubicacion_texto: string;
  prioridad: 'media' | 'alta' | 'critica';
  estado: 'pendiente' | 'en_proceso' | 'resuelto';
  is_internal: boolean;
  created_at: string;
}
