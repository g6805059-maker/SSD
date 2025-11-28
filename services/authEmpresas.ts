import { User } from "../types";

export interface Empresa {
  id: string;
  nombre: string;
  usuario: string;
  password?: string; // In real app, this would be hashed
  correo?: string;
  telefono?: string;
  zonasAutorizadas: number[];
  estado: 'activo' | 'inactivo';
}

export interface ReporteEmpresarial {
  id: string;
  tipo: string;
  descripcion: string;
  ciudad: string;
  prioridad: 'baja' | 'media' | 'alta';
  estado: 'pendiente' | 'atendido' | 'resuelto';
  createdAt: string;
}

export interface Admin {
  id: string;
  usuario: string;
  role: 'admin';
}

// Mock Data
let mockEmpresas: Empresa[] = [
  { id: '1', nombre: 'Seguridad Privada Delta', usuario: 'delta', password: '123', zonasAutorizadas: [1, 2, 8], estado: 'activo', correo: 'contacto@delta.com' },
  { id: '2', nombre: 'Vigilancia Norte', usuario: 'norte', password: '123', zonasAutorizadas: [9], estado: 'inactivo' }
];

let mockReportes: ReporteEmpresarial[] = [
  { id: 'r1', tipo: 'Intrusión', descripcion: 'Alarma activada en sector industrial', ciudad: 'Guayaquil', prioridad: 'alta', estado: 'pendiente', createdAt: new Date().toISOString() },
  { id: 'r2', tipo: 'Sospechoso', descripcion: 'Vehículo sin placas rondando', ciudad: 'Quito', prioridad: 'media', estado: 'atendido', createdAt: new Date().toISOString() },
  { id: 'r3', tipo: 'Robo', descripcion: 'Asalto a local comercial en Urdesa', ciudad: 'Guayaquil', prioridad: 'alta', estado: 'pendiente', createdAt: new Date().toISOString() }
];

// Helper to simulate delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const loginAdmin = async (usuario: string, pass: string): Promise<Admin> => {
  await delay(800);
  // Credenciales actualizadas a solicitud
  if (usuario === 'admin' && pass === 'Dacosta2001@a') {
    return { id: 'admin1', usuario, role: 'admin' };
  }
  throw new Error('Credenciales de administrador inválidas');
};

export const loginEmpresa = async (usuario: string, pass: string): Promise<Empresa> => {
    await delay(800);
    const empresa = mockEmpresas.find(e => e.usuario === usuario && e.password === pass);
    
    if (!empresa) {
        throw new Error('Usuario o contraseña incorrectos');
    }
    
    if (empresa.estado === 'inactivo') {
        throw new Error('Esta cuenta de empresa ha sido desactivada');
    }

    return empresa;
};

export const crearEmpresa = async (data: Omit<Empresa, 'id' | 'estado'> & { password?: string }) => {
  await delay(800);
  const newEmpresa: Empresa = {
    id: Math.random().toString(36).substr(2, 9),
    nombre: data.nombre,
    usuario: data.usuario,
    password: data.password, // Storing plain text for mock
    correo: data.correo,
    telefono: data.telefono,
    zonasAutorizadas: data.zonasAutorizadas || [],
    estado: 'activo'
  };
  mockEmpresas.push(newEmpresa);
  return newEmpresa;
};

export const obtenerEmpresas = async (): Promise<Empresa[]> => {
  await delay(500);
  return [...mockEmpresas];
};

export const actualizarEstadoEmpresa = async (id: string, estado: 'activo' | 'inactivo') => {
  await delay(500);
  mockEmpresas = mockEmpresas.map(e => e.id === id ? { ...e, estado } : e);
  return true;
};

export const obtenerReportesEmpresariales = async (): Promise<ReporteEmpresarial[]> => {
  await delay(500);
  return [...mockReportes];
};

export const actualizarEstadoReporte = async (id: string, estado: 'pendiente' | 'atendido' | 'resuelto') => {
    await delay(500);
    mockReportes = mockReportes.map(r => r.id === id ? { ...r, estado } : r);
    return true;
};

// Simple User Auth
export const loginUser = async (username: string, pass: string): Promise<User> => {
    await delay(800);
    // Mock user login
    if (username.length > 3) {
        return {
            id: 'u1',
            username,
            nombre: username.charAt(0).toUpperCase() + username.slice(1),
            zonaPolicial: 8,
            ciudad: 'Guayaquil',
            role: 'user'
        }
    }
    throw new Error("Usuario no encontrado");
}