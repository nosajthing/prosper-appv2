// User Types
export interface User {
  id: string;
  name: string;
  nameEn: string;
  avatar: string;
  phone: string;
  email: string;
  idNumber: string;
  dateOfBirth: string;
  company: string;
  companyEn: string;
}

export type FamilyMemberType = 'self' | 'spouse' | 'parent' | 'child';

export interface FamilyMember {
  id: string;
  type: FamilyMemberType;
  name: string;
  nameEn: string;
  relationship: string;
  relationshipEn: string;
  insuranceCardId: string;
  dateOfBirth: string;
}

// Insurance Types
export interface InsuranceCard {
  id: string;
  memberId: string;
  memberName: string;
  memberNameEn: string;
  company: string;
  companyEn: string;
  policyNumber: string;
  validFrom: string;
  validTo: string;
  cardNumber: string;
  dateOfBirth: string;
  familyMemberType: FamilyMemberType;
}

export interface BenefitCategory {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  limit: number;
  used: number;
  currency: string;
  directBilling: boolean;
  requiresPreAuth: boolean;
  reimbursementRate: number;
  maxClaims: number | null;
}

export interface BenefitPlan {
  id: string;
  cardId: string;
  yearlyExpense: number;
  yearlyReimbursed: number;
  currency: string;
  categories: BenefitCategory[];
}

// Hospital Types
export type HospitalType = 'public' | 'private';

export interface Hospital {
  id: string;
  name: string;
  nameEn: string;
  address: string;
  addressEn: string;
  distance: string;
  type: HospitalType;
  grade: string;
  tags: string[];
  tagsEn: string[];
  image: string;
  phone: string;
  requiresProsperBooking: boolean;
  isPreferred: boolean;
  has24hER: boolean;
  latitude: number;
  longitude: number;
  departments: Department[];
}

export interface Department {
  id: string;
  name: string;
  nameEn: string;
}

// Appointment Types
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  status: AppointmentStatus;
  patientId: string;
  patientName: string;
  patientNameEn: string;
  hospitalId: string;
  hospitalName: string;
  hospitalNameEn: string;
  department: string;
  departmentEn: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  symptoms: string;
  createdAt: string;
}

// Claim Types
export type ClaimStatus = 'pending' | 'processing' | 'approved' | 'rejected' | 'completed';
export type Currency = 'CNY' | 'HKD' | 'USD' | 'OTHER';

export interface Document {
  id: string;
  type: string;
  name: string;
  uri: string;
  uploadedAt: string;
}

export interface BankAccount {
  id: string;
  currency: Currency;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  swiftCode?: string;
}

export interface Claim {
  id: string;
  type: 'post-claim' | 'direct-billing';
  status: ClaimStatus;
  patientId: string;
  patientName: string;
  hospitalName: string;
  visitDate: string;
  claimAmount: number;
  approvedAmount: number;
  currency: Currency;
  diagnosis: string;
  documents: Document[];
  bankAccount?: BankAccount;
  submittedAt: string;
  updatedAt: string;
}

// Pre-Authorization Types
export type PreAuthStatus = 'pending' | 'approved' | 'rejected' | 'expired';
export type VisitType = 'inpatient' | 'outpatient' | 'emergency';

export interface PreAuth {
  id: string;
  status: PreAuthStatus;
  patientId: string;
  patientName: string;
  patientNameEn: string;
  hospitalName: string;
  hospitalNameEn: string;
  visitType: VisitType;
  expectedDate: string;
  expectedDays: number;
  estimatedAmount: number;
  currency: Currency;
  directBilling: boolean;
  documents: Document[];
  signature: string;
  submittedAt: string;
  expiresAt: string;
}

// Notification Types
export type NotificationType = 'appointment' | 'claim' | 'preAuth' | 'billing' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  titleEn: string;
  message: string;
  messageEn: string;
  status: string;
  read: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

// Telemedicine Types
export interface Prescription {
  id: string;
  doctorName: string;
  doctorNameEn: string;
  diagnosis: string;
  diagnosisEn: string;
  medicines: Medicine[];
  createdAt: string;
}

export interface Medicine {
  id: string;
  name: string;
  nameEn: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  price: number;
}

export interface MedicineOrder {
  id: string;
  prescriptionId: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  medicines: Medicine[];
  totalAmount: number;
  currency: Currency;
  deliveryAddress: string;
  createdAt: string;
  estimatedDelivery: string;
}

// ID Document Types
export type IDDocumentType = 'id_card' | 'passport' | 'other';

export interface IDDocument {
  id: string;
  type: IDDocumentType;
  number: string;
  name: string;
  frontImage: string;
  backImage?: string;
  expiryDate?: string;
}
