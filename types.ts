export type Role = 'PATIENT' | 'DENTIST' | 'ADMIN';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  // Patient specific
  age?: number;
  dentalHistory?: string;
  lastVisit?: string;
  // Dentist specific
  specialty?: string;
  clinicName?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'Checkup' | 'Cleaning' | 'Surgery' | 'Consultation';
  status: 'Confirmed' | 'Pending' | 'Completed';
}

export interface TreatmentPlan {
  diagnosis: string;
  priority: 'High' | 'Medium' | 'Low';
  procedures: {
    name: string;
    cost: number;
    duration: string;
  }[];
  totalCost: number;
  aiAnalysis?: string;
}

export interface ClinicalNote {
  id: string;
  date: string;
  rawInput: string;
  structuredData: {
    chiefComplaint: string;
    observations: string;
    plan: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface ServiceItem {
  title: string;
  description: string;
  price: string;
  icon: string;
}
