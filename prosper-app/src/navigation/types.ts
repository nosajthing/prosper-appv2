import { NavigatorScreenParams } from '@react-navigation/native';

// Home Stack
export type HomeStackParamList = {
  HomeMain: undefined;
  InsuranceCard: undefined;
  InsuranceCardDetail: undefined;
  Benefits: undefined;
  BenefitDetails: { categoryId: string };
  DirectBilling: undefined;
  HospitalList: undefined;
  HospitalDetail: { hospitalId: string };
  AppointmentForm: { hospitalId: string };
  AppointmentSuccess: { appointmentId: string };
  Claims: undefined;
  ClaimApplication: undefined;
  ClaimTerms: undefined;
  ClaimInfo: undefined;
  ClaimUpload: undefined;
  ClaimConfirm: undefined;
  ClaimSuccess: { claimId: string };
  AddBankCard: { currency: string };
  PreAuth: undefined;
  PreAuthPrepare: undefined;
  PreAuthForm: undefined;
  PreAuthUpload: undefined;
  PreAuthSignature: undefined;
  PreAuthSuccess: { preAuthId: string };
  PreAuthRecords: undefined;
  PreAuthDetail: { preAuthId: string };
  Telemedicine: undefined;
  TelemedicineTransition: undefined;
  VideoCall: undefined;
  Calling: undefined;
  InCall: undefined;
  Prescription: { prescriptionId: string };
  MedicineOrder: { prescriptionId: string };
  OrderDetail: { orderId: string };
  ChronicMedicine: undefined;
  ChronicMedicineDetail: undefined;
  ChronicMedicineTerms: undefined;
  ChronicMedicineUpload: undefined;
  ChronicMedicineForm: undefined;
  ChronicMedicineConfirm: undefined;
  ChronicMedicineSignature: undefined;
  ChronicMedicineSuccess: undefined;
  CustomerService: undefined;
  AddPCM: undefined;
  ValueAddedServices: undefined;
};

// Messages Stack
export type MessagesStackParamList = {
  MessagesMain: undefined;
  NotificationDetail: { notificationId: string };
};

// Me Stack
export type MeStackParamList = {
  MeMain: undefined;
  Profile: undefined;
  PersonalInfo: undefined;
  IDDocuments: undefined;
  AddIDDocument: undefined;
  AppointmentRecords: undefined;
  AppointmentDetail: { appointmentId: string };
  PreAuthRecords: undefined;
  PreAuthDetail: { preAuthId: string };
  ClaimRecords: undefined;
  ClaimDetail: { claimId: string };
  DownloadDocuments: undefined;
  FavoriteHospitals: undefined;
  Feedback: undefined;
  Settings: undefined;
  About: undefined;
  FAQ: undefined;
  SwitchCard: undefined;
};

// Tab Navigator
export type TabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Messages: NavigatorScreenParams<MessagesStackParamList>;
  Me: NavigatorScreenParams<MeStackParamList>;
};

// Root Navigator
export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
};

// Declare global types for navigation
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
