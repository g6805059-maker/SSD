import { supabase, Usuario } from '../lib/supabase'; // Assuming supabase client is in lib/supabase
import { AdminEntity, EmpresaEntity, ReporteEmpresarial } from '../types';

// === ADMIN SERVICES ===

export const loginAdminSupabase = async (usuario: string, password: string): Promise<AdminEntity> => {
  // ACCESO MAESTRO / FALLBACK
  // Permite el ingreso inmediato si la base de datos falla o no tiene el usuario creado
  if (usuario === 'admin' && password === 'Dacosta2001@a') {
    return {
      id: 'master-admin-local',
      usuario: 'admin',
      rol: 'admin'
    } as AdminEntity;
  }

  const { data, error } = await supabase
    .from('admins')
    .select('*')
    .eq('usuario', usuario)
    .eq('password_hash', password) // In production, verify hash, don't query by password
    .single();

  if (error || !data) throw new Error('Credenciales de administrador inválidas');
  
  return data as AdminEntity;
};

export const createEmpresa = async (empresa: Omit<EmpresaEntity, 'id' | 'created_at'> & { password_hash: string }) => {
  const { data, error } = await supabase
    .from('empresas')
    .insert([empresa])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
};

export const getEmpresas = async (): Promise<EmpresaEntity[]> => {
  const { data, error } = await supabase
    .from('empresas')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as EmpresaEntity[];
};

export const toggleEmpresaStatus = async (id: string, currentStatus: string) => {
  const newStatus = currentStatus === 'activo' ? 'inactivo' : 'activo';
  const { error } = await supabase
    .from('empresas')
    .update({ estado: newStatus })
    .eq('id', id);

  if (error) throw error;
  return newStatus;
};

export const getAllPriorityReports = async (): Promise<ReporteEmpresarial[]> => {
  const { data, error } = await supabase
    .from('reportes_empresariales')
    .select('*, empresas(nombre)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const getSystemStats = async () => {
  // Aggregate stats via Supabase count
  const { count: empresasCount } = await supabase.from('empresas').select('*', { count: 'exact', head: true });
  const { count: reportesCount } = await supabase.from('reportes_empresariales').select('*', { count: 'exact', head: true });
  
  // Logic to simulate risk calculation
  return {
    empresas: empresasCount || 0,
    reportes: reportesCount || 0,
    nivelRiesgo: 'MEDIO' // This would be calculated based on real data in a full backend
  };
};

// === EMPRESA SERVICES ===

export const loginEmpresaSupabase = async (usuario: string, password: string): Promise<EmpresaEntity> => {
  const { data, error } = await supabase
    .from('empresas')
    .select('*')
    .eq('usuario', usuario)
    .eq('password_hash', password)
    .single();

  if (error || !data) throw new Error('Credenciales incorrectas');
  if (data.estado !== 'activo') throw new Error('Cuenta desactivada. Contacte al administrador.');

  return data as EmpresaEntity;
};

export const createReporteEmpresarial = async (reporte: Omit<ReporteEmpresarial, 'id' | 'created_at' | 'estado'>) => {
  const { data, error } = await supabase
    .from('reportes_empresariales')
    .insert([reporte])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
};

export const getEmpresaReports = async (empresaId: string): Promise<ReporteEmpresarial[]> => {
  const { data, error } = await supabase
    .from('reportes_empresariales')
    .select('*')
    .eq('empresa_id', empresaId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as ReporteEmpresarial[];
};