export type Role = 'parent' | 'driver';
export type Shift = 'manha' | 'tarde';
export type StudentStatus = 'pendente' | 'embarcado' | 'entregue' | 'faltou';

export interface Profile {
  id: string;
  name: string;
  role: Role;
  phone?: string;
  license_plate?: string; // Only for drivers
}

export interface School {
  id: string;
  name: string;
  address?: string;
}

export interface Student {
  id: string;
  name: string;
  parent_id: string;
  driver_id: string;
  school_id: string;
  shift: Shift;
  status: StudentStatus;
  school?: School;
  driver?: Profile;
}
