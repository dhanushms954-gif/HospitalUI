export type CampusId = 'all' | 'bengaluru' | 'hyderabad' | 'chennai' | 'mysuru';

export type SpecialityCategory =
  | 'All'
  | 'Cardiac & Vascular'
  | 'Neuro & Spine'
  | 'Oncology & Transplants'
  | 'Orthopaedics & Robotics'
  | 'Organ & Critical Care';

export interface Speciality {
  id: string;
  code: string;
  name: string;
  category: Exclude<SpecialityCategory, 'All'>;
  shortDescription: string;
  clinicalOverview: string;
  image?: string;
  treatments: string[];
  technology: string[];
  annualProcedures: string;
  leadDoctorId: string;
}

export interface Doctor {
  id: string;
  name: string;
  initials: string;
  designation: string;
  department: string;
  specialityId: string;
  qualifications: string;
  experienceYears: number;
  campusId: Exclude<CampusId, 'all'>;
  campusName: string;
  image?: string;
  languages: string[];
  opdSchedule: string;
  consultationFee: number;
  clinicalFocus: string[];
  biography: string;
  availableSlots: string[];
}

export interface HealthPackage {
  id: string;
  name: string;
  audience: string;
  duration: string;
  fastingRequired: boolean;
  price: number;
  parametersCount: number;
  summary: string;
  includedTests: string[];
}

export interface Campus {
  id: Exclude<CampusId, 'all'>;
  city: string;
  name: string;
  address: string;
  emergencyPhone: string;
  opdPhone: string;
  beds: number;
  icuBeds: number;
  operatingTheatres: number;
  accreditations: string;
  highlights: string[];
}

export interface PatientStory {
  id: string;
  patientName: string;
  ageCity: string;
  procedure: string;
  department: string;
  consultantName: string;
  outcomeMetric: string;
  beforeSummary: string;
  outcomeQuote: string;
}

export interface HealthArticle {
  id: string;
  category: string;
  publishedDate: string;
  readTime: string;
  title: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  content: string[];
}

export type BookingMode = 'consultation' | 'checkup' | 'second_opinion';

export interface AppointmentRecord {
  id: string;
  referenceCode: string;
  mode: BookingMode;
  campusId: Exclude<CampusId, 'all'>;
  campusName: string;
  specialityName?: string;
  doctorId?: string;
  doctorName?: string;
  packageId?: string;
  packageName?: string;
  preferredDate: string;
  timeSlot: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  notes: string;
  createdAt: string;
}
