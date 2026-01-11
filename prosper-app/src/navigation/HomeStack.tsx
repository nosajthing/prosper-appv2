import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';
import { HomeScreen } from '../screens/home/HomeScreen';
import { InsuranceCardScreen } from '../screens/insurance-card/InsuranceCardScreen';
import { BenefitsScreen } from '../screens/benefits/BenefitsScreen';
import { HospitalListScreen } from '../screens/direct-billing/HospitalListScreen';
import { HospitalDetailScreen } from '../screens/direct-billing/HospitalDetailScreen';
import { AppointmentFormScreen } from '../screens/direct-billing/AppointmentFormScreen';
import { AppointmentSuccessScreen } from '../screens/direct-billing/AppointmentSuccessScreen';
import {
  InsuranceCardDetailScreen,
  BenefitDetailsScreen,
  ClaimsScreen,
  ClaimApplicationScreen,
  ClaimTermsScreen,
  ClaimInfoScreen,
  ClaimUploadScreen,
  ClaimConfirmScreen,
  ClaimSuccessScreen,
  AddBankCardScreen,
  PreAuthScreen,
  PreAuthPrepareScreen,
  PreAuthFormScreen,
  PreAuthUploadScreen,
  PreAuthSignatureScreen,
  PreAuthSuccessScreen,
  PreAuthRecordsScreen,
  PreAuthDetailScreen,
  TelemedicineScreen,
  TelemedicineTransitionScreen,
  VideoCallScreen,
  CallingScreen,
  InCallScreen,
  PrescriptionScreen,
  MedicineOrderScreen,
  OrderDetailScreen,
  ChronicMedicineScreen,
  ChronicMedicineDetailScreen,
  ChronicMedicineTermsScreen,
  ChronicMedicineUploadScreen,
  ChronicMedicineFormScreen,
  ChronicMedicineConfirmScreen,
  ChronicMedicineSignatureScreen,
  ChronicMedicineSuccessScreen,
  CustomerServiceScreen,
  AddPCMScreen,
  ValueAddedServicesScreen,
} from '../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} />

      {/* Insurance Card */}
      <Stack.Screen name="InsuranceCard" component={InsuranceCardScreen} />
      <Stack.Screen name="InsuranceCardDetail" component={InsuranceCardDetailScreen} />

      {/* Benefits */}
      <Stack.Screen name="Benefits" component={BenefitsScreen} />
      <Stack.Screen name="BenefitDetails" component={BenefitDetailsScreen} />

      {/* Direct Billing / Appointments */}
      <Stack.Screen name="DirectBilling" component={HospitalListScreen} />
      <Stack.Screen name="HospitalList" component={HospitalListScreen} />
      <Stack.Screen name="HospitalDetail" component={HospitalDetailScreen} />
      <Stack.Screen name="AppointmentForm" component={AppointmentFormScreen} />
      <Stack.Screen name="AppointmentSuccess" component={AppointmentSuccessScreen} />

      {/* Claims */}
      <Stack.Screen name="Claims" component={ClaimsScreen} />
      <Stack.Screen name="ClaimApplication" component={ClaimApplicationScreen} />
      <Stack.Screen name="ClaimTerms" component={ClaimTermsScreen} />
      <Stack.Screen name="ClaimInfo" component={ClaimInfoScreen} />
      <Stack.Screen name="ClaimUpload" component={ClaimUploadScreen} />
      <Stack.Screen name="ClaimConfirm" component={ClaimConfirmScreen} />
      <Stack.Screen name="ClaimSuccess" component={ClaimSuccessScreen} />
      <Stack.Screen name="AddBankCard" component={AddBankCardScreen} />

      {/* Pre-Authorization */}
      <Stack.Screen name="PreAuth" component={PreAuthScreen} />
      <Stack.Screen name="PreAuthPrepare" component={PreAuthPrepareScreen} />
      <Stack.Screen name="PreAuthForm" component={PreAuthFormScreen} />
      <Stack.Screen name="PreAuthUpload" component={PreAuthUploadScreen} />
      <Stack.Screen name="PreAuthSignature" component={PreAuthSignatureScreen} />
      <Stack.Screen name="PreAuthSuccess" component={PreAuthSuccessScreen} />
      <Stack.Screen name="PreAuthRecords" component={PreAuthRecordsScreen} />
      <Stack.Screen name="PreAuthDetail" component={PreAuthDetailScreen} />

      {/* Telemedicine */}
      <Stack.Screen name="Telemedicine" component={TelemedicineScreen} />
      <Stack.Screen name="TelemedicineTransition" component={TelemedicineTransitionScreen} />
      <Stack.Screen name="VideoCall" component={VideoCallScreen} />
      <Stack.Screen name="Calling" component={CallingScreen} />
      <Stack.Screen name="InCall" component={InCallScreen} />
      <Stack.Screen name="Prescription" component={PrescriptionScreen} />
      <Stack.Screen name="MedicineOrder" component={MedicineOrderScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />

      {/* Chronic Medicine */}
      <Stack.Screen name="ChronicMedicine" component={ChronicMedicineScreen} />
      <Stack.Screen name="ChronicMedicineDetail" component={ChronicMedicineDetailScreen} />
      <Stack.Screen name="ChronicMedicineTerms" component={ChronicMedicineTermsScreen} />
      <Stack.Screen name="ChronicMedicineUpload" component={ChronicMedicineUploadScreen} />
      <Stack.Screen name="ChronicMedicineForm" component={ChronicMedicineFormScreen} />
      <Stack.Screen name="ChronicMedicineConfirm" component={ChronicMedicineConfirmScreen} />
      <Stack.Screen name="ChronicMedicineSignature" component={ChronicMedicineSignatureScreen} />
      <Stack.Screen name="ChronicMedicineSuccess" component={ChronicMedicineSuccessScreen} />

      {/* Customer Service */}
      <Stack.Screen name="CustomerService" component={CustomerServiceScreen} />
      <Stack.Screen name="AddPCM" component={AddPCMScreen} />

      {/* Value-added Services */}
      <Stack.Screen name="ValueAddedServices" component={ValueAddedServicesScreen} />
    </Stack.Navigator>
  );
};
