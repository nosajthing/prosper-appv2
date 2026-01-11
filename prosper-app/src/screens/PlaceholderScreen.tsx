import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen } from '../components/layout/Screen';
import { Header } from '../components/layout/Header';
import { colors, spacing, typography } from '../theme';

interface PlaceholderScreenProps {
  title: string;
  showBack?: boolean;
}

export const PlaceholderScreen: React.FC<PlaceholderScreenProps> = ({
  title,
  showBack = true,
}) => {
  return (
    <Screen>
      <Header title={title} showBack={showBack} />
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>Coming Soon</Text>
      </View>
    </Screen>
  );
};

// Create individual placeholder components for each screen
export const InsuranceCardScreen = () => <PlaceholderScreen title="Insurance Card" />;
export const InsuranceCardDetailScreen = () => <PlaceholderScreen title="Card Detail" />;
export const BenefitsScreen = () => <PlaceholderScreen title="Benefits" />;
export const BenefitDetailsScreen = () => <PlaceholderScreen title="Benefit Details" />;
export const HospitalListScreen = () => <PlaceholderScreen title="Hospital List" />;
export const HospitalDetailScreen = () => <PlaceholderScreen title="Hospital Detail" />;
export const AppointmentFormScreen = () => <PlaceholderScreen title="Appointment Form" />;
export const AppointmentSuccessScreen = () => <PlaceholderScreen title="Appointment Success" />;
export const ClaimsScreen = () => <PlaceholderScreen title="Claims" />;
export const ClaimApplicationScreen = () => <PlaceholderScreen title="Claim Application" />;
export const ClaimTermsScreen = () => <PlaceholderScreen title="Claim Terms" />;
export const ClaimInfoScreen = () => <PlaceholderScreen title="Claim Info" />;
export const ClaimUploadScreen = () => <PlaceholderScreen title="Claim Upload" />;
export const ClaimConfirmScreen = () => <PlaceholderScreen title="Claim Confirm" />;
export const ClaimSuccessScreen = () => <PlaceholderScreen title="Claim Success" />;
export const AddBankCardScreen = () => <PlaceholderScreen title="Add Bank Card" />;
export const PreAuthScreen = () => <PlaceholderScreen title="Pre-Authorization" />;
export const PreAuthPrepareScreen = () => <PlaceholderScreen title="Pre-Auth Prepare" />;
export const PreAuthFormScreen = () => <PlaceholderScreen title="Pre-Auth Form" />;
export const PreAuthUploadScreen = () => <PlaceholderScreen title="Pre-Auth Upload" />;
export const PreAuthSignatureScreen = () => <PlaceholderScreen title="Pre-Auth Signature" />;
export const PreAuthSuccessScreen = () => <PlaceholderScreen title="Pre-Auth Success" />;
export const PreAuthRecordsScreen = () => <PlaceholderScreen title="Pre-Auth Records" />;
export const PreAuthDetailScreen = () => <PlaceholderScreen title="Pre-Auth Detail" />;
export const TelemedicineScreen = () => <PlaceholderScreen title="Telemedicine" />;
export const TelemedicineTransitionScreen = () => <PlaceholderScreen title="Connecting..." />;
export const VideoCallScreen = () => <PlaceholderScreen title="Video Call" />;
export const CallingScreen = () => <PlaceholderScreen title="Calling" />;
export const InCallScreen = () => <PlaceholderScreen title="In Call" />;
export const PrescriptionScreen = () => <PlaceholderScreen title="Prescription" />;
export const MedicineOrderScreen = () => <PlaceholderScreen title="Medicine Order" />;
export const OrderDetailScreen = () => <PlaceholderScreen title="Order Detail" />;
export const ChronicMedicineScreen = () => <PlaceholderScreen title="Chronic Medicine" />;
export const ChronicMedicineDetailScreen = () => <PlaceholderScreen title="Service Detail" />;
export const ChronicMedicineTermsScreen = () => <PlaceholderScreen title="Service Terms" />;
export const ChronicMedicineUploadScreen = () => <PlaceholderScreen title="Upload Materials" />;
export const ChronicMedicineFormScreen = () => <PlaceholderScreen title="Application Form" />;
export const ChronicMedicineConfirmScreen = () => <PlaceholderScreen title="Confirmation" />;
export const ChronicMedicineSignatureScreen = () => <PlaceholderScreen title="Signature" />;
export const ChronicMedicineSuccessScreen = () => <PlaceholderScreen title="Success" />;
export const CustomerServiceScreen = () => <PlaceholderScreen title="Customer Service" />;
export const AddPCMScreen = () => <PlaceholderScreen title="Add Care Manager" />;
export const ValueAddedServicesScreen = () => <PlaceholderScreen title="Value-added Services" />;

// Me Stack Screens
export const ProfileScreen = () => <PlaceholderScreen title="Profile" />;
export const PersonalInfoScreen = () => <PlaceholderScreen title="Personal Info" />;
export const IDDocumentsScreen = () => <PlaceholderScreen title="ID Documents" />;
export const AddIDDocumentScreen = () => <PlaceholderScreen title="Add Document" />;
export const AppointmentRecordsScreen = () => <PlaceholderScreen title="Appointment Records" />;
export const AppointmentDetailScreen = () => <PlaceholderScreen title="Appointment Detail" />;
export const ClaimRecordsScreen = () => <PlaceholderScreen title="Claim Records" />;
export const ClaimDetailScreen = () => <PlaceholderScreen title="Claim Detail" />;
export const DownloadDocumentsScreen = () => <PlaceholderScreen title="Download Documents" />;
export const FavoriteHospitalsScreen = () => <PlaceholderScreen title="Favorite Hospitals" />;
export const FeedbackScreen = () => <PlaceholderScreen title="Feedback" />;
export const SettingsScreen = () => <PlaceholderScreen title="Settings" />;
export const AboutScreen = () => <PlaceholderScreen title="About" />;
export const FAQScreen = () => <PlaceholderScreen title="FAQ" />;
export const SwitchCardScreen = () => <PlaceholderScreen title="Switch Card" />;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
});
