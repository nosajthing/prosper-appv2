import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  InsuranceCard,
  BenefitPlan,
  Hospital,
  Appointment,
  Claim,
  PreAuth,
  Notification,
} from '../types';
import {
  insuranceCards,
  benefitPlans,
  hospitals,
  appointments,
  claims,
  preAuths,
  notifications,
} from '../data';
import { useAuth } from './AuthContext';

interface InsuranceContextType {
  // Insurance Cards
  cards: InsuranceCard[];
  currentCard: InsuranceCard | null;

  // Benefits
  benefitPlan: BenefitPlan | null;

  // Hospitals
  hospitals: Hospital[];
  favoriteHospitals: Hospital[];
  toggleFavoriteHospital: (hospitalId: string) => void;

  // Appointments
  appointments: Appointment[];
  upcomingAppointment: Appointment | null;
  addAppointment: (appointment: Appointment) => void;

  // Claims
  claims: Claim[];
  addClaim: (claim: Claim) => void;

  // Pre-Authorizations
  preAuths: PreAuth[];
  addPreAuth: (preAuth: PreAuth) => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;

  // Loading state
  isLoading: boolean;
}

const InsuranceContext = createContext<InsuranceContextType | undefined>(undefined);

const STORAGE_KEYS = {
  FAVORITE_HOSPITALS: '@prosper/favorite_hospitals',
  APPOINTMENTS: '@prosper/appointments',
  CLAIMS: '@prosper/claims',
  PRE_AUTHS: '@prosper/pre_auths',
  NOTIFICATIONS: '@prosper/notifications',
};

export const InsuranceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { selectedFamilyMember } = useAuth();

  const [cards] = useState<InsuranceCard[]>(insuranceCards);
  const [allHospitals] = useState<Hospital[]>(hospitals);
  const [favoriteHospitalIds, setFavoriteHospitalIds] = useState<string[]>([]);
  const [userAppointments, setUserAppointments] = useState<Appointment[]>(appointments);
  const [userClaims, setUserClaims] = useState<Claim[]>(claims);
  const [userPreAuths, setUserPreAuths] = useState<PreAuth[]>(preAuths);
  const [userNotifications, setUserNotifications] = useState<Notification[]>(notifications);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved data on mount
  useEffect(() => {
    loadSavedData();
  }, []);

  const loadSavedData = async () => {
    try {
      const [favHospitals, savedNotifications] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_HOSPITALS),
        AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS),
      ]);

      if (favHospitals) {
        setFavoriteHospitalIds(JSON.parse(favHospitals));
      }
      if (savedNotifications) {
        setUserNotifications(JSON.parse(savedNotifications));
      }
    } catch (error) {
      console.error('Failed to load saved data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get current card based on selected family member
  const currentCard = cards.find(
    card => card.id === selectedFamilyMember.insuranceCardId
  ) || null;

  // Get benefit plan for current card
  const benefitPlan = currentCard
    ? benefitPlans.find(plan => plan.cardId === currentCard.id) || null
    : null;

  // Get favorite hospitals
  const favoriteHospitals = allHospitals.filter(h => favoriteHospitalIds.includes(h.id));

  // Toggle favorite hospital
  const toggleFavoriteHospital = async (hospitalId: string) => {
    const newFavorites = favoriteHospitalIds.includes(hospitalId)
      ? favoriteHospitalIds.filter(id => id !== hospitalId)
      : [...favoriteHospitalIds, hospitalId];

    setFavoriteHospitalIds(newFavorites);
    await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_HOSPITALS, JSON.stringify(newFavorites));
  };

  // Get upcoming appointment
  const upcomingAppointment = userAppointments
    .filter(a => a.status === 'confirmed' && new Date(a.appointmentDate) >= new Date())
    .sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime())[0] || null;

  // Add new appointment
  const addAppointment = (appointment: Appointment) => {
    setUserAppointments(prev => [...prev, appointment]);
  };

  // Add new claim
  const addClaim = (claim: Claim) => {
    setUserClaims(prev => [...prev, claim]);
  };

  // Add new pre-auth
  const addPreAuth = (preAuth: PreAuth) => {
    setUserPreAuths(prev => [...prev, preAuth]);
  };

  // Get unread notification count
  const unreadCount = userNotifications.filter(n => !n.read).length;

  // Mark notification as read
  const markAsRead = async (notificationId: string) => {
    const updated = userNotifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    setUserNotifications(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    const updated = userNotifications.map(n => ({ ...n, read: true }));
    setUserNotifications(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  };

  const value: InsuranceContextType = {
    cards,
    currentCard,
    benefitPlan,
    hospitals: allHospitals,
    favoriteHospitals,
    toggleFavoriteHospital,
    appointments: userAppointments,
    upcomingAppointment,
    addAppointment,
    claims: userClaims,
    addClaim,
    preAuths: userPreAuths,
    addPreAuth,
    notifications: userNotifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    isLoading,
  };

  return (
    <InsuranceContext.Provider value={value}>
      {children}
    </InsuranceContext.Provider>
  );
};

export const useInsurance = (): InsuranceContextType => {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error('useInsurance must be used within an InsuranceProvider');
  }
  return context;
};
