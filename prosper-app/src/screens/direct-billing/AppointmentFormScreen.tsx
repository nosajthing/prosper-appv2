import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useAuth, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';
import { format, addDays } from 'date-fns';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;
type RouteProps = RouteProp<HomeStackParamList, 'AppointmentForm'>;

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export const AppointmentFormScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { t, isZh } = useLanguage();
  const { selectedFamilyMember } = useAuth();
  const { hospitals, addAppointment } = useInsurance();

  const hospital = hospitals.find(h => h.id === route.params.hospitalId);

  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate next 7 days for date selection
  const availableDates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i + 1));

  const handleSubmit = async () => {
    if (!hospital || !selectedDepartment || !selectedDate || !selectedTime) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const department = hospital.departments.find(d => d.id === selectedDepartment);
    const appointmentId = `apt-${Date.now()}`;

    addAppointment({
      id: appointmentId,
      status: 'confirmed',
      patientId: selectedFamilyMember.id,
      patientName: selectedFamilyMember.name,
      patientNameEn: selectedFamilyMember.nameEn,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      hospitalNameEn: hospital.nameEn,
      department: department?.name || '',
      departmentEn: department?.nameEn || '',
      doctorName: 'Dr. TBD',
      appointmentDate: format(selectedDate, 'yyyy-MM-dd'),
      appointmentTime: selectedTime,
      symptoms,
      createdAt: new Date().toISOString(),
    });

    setIsSubmitting(false);
    navigation.navigate('AppointmentSuccess', { appointmentId });
  };

  const isFormValid = selectedDepartment && selectedDate && selectedTime;

  if (!hospital) {
    return (
      <Screen>
        <Header title={t('directBilling.appointmentForm')} showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('common.noData')}</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title={t('directBilling.appointmentForm')} showBack />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Hospital Info */}
        <View style={styles.hospitalCard}>
          <Text style={styles.hospitalName}>
            {isZh ? hospital.name : hospital.nameEn}
          </Text>
          <Text style={styles.hospitalAddress}>
            {isZh ? hospital.address : hospital.addressEn}
          </Text>
        </View>

        {/* Patient Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('directBilling.patient')}</Text>
          <View style={styles.patientCard}>
            <Icon name="user" size={24} color={colors.primary} />
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>
                {isZh ? selectedFamilyMember.name : selectedFamilyMember.nameEn}
              </Text>
              <Text style={styles.patientRelation}>
                {isZh ? selectedFamilyMember.relationship : selectedFamilyMember.relationshipEn}
              </Text>
            </View>
          </View>
        </View>

        {/* Department Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('directBilling.selectDepartment')}</Text>
          <View style={styles.optionsGrid}>
            {hospital.departments.map((dept) => (
              <TouchableOpacity
                key={dept.id}
                style={[
                  styles.optionCard,
                  selectedDepartment === dept.id && styles.optionCardActive,
                ]}
                onPress={() => setSelectedDepartment(dept.id)}
              >
                <Text style={[
                  styles.optionText,
                  selectedDepartment === dept.id && styles.optionTextActive,
                ]}>
                  {isZh ? dept.name : dept.nameEn}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('directBilling.selectDate')}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesContainer}
          >
            {availableDates.map((date) => {
              const isSelected = selectedDate &&
                format(selectedDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');

              return (
                <TouchableOpacity
                  key={date.toISOString()}
                  style={[
                    styles.dateCard,
                    isSelected && styles.dateCardActive,
                  ]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text style={[
                    styles.dateWeekday,
                    isSelected && styles.dateTextActive,
                  ]}>
                    {format(date, 'EEE')}
                  </Text>
                  <Text style={[
                    styles.dateDay,
                    isSelected && styles.dateTextActive,
                  ]}>
                    {format(date, 'd')}
                  </Text>
                  <Text style={[
                    styles.dateMonth,
                    isSelected && styles.dateTextActive,
                  ]}>
                    {format(date, 'MMM')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('directBilling.selectTime')}</Text>
          <View style={styles.timeGrid}>
            {timeSlots.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeCard,
                  selectedTime === time && styles.timeCardActive,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[
                  styles.timeText,
                  selectedTime === time && styles.timeTextActive,
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Symptoms */}
        <View style={styles.section}>
          <Input
            label={t('directBilling.symptoms')}
            placeholder={t('directBilling.symptomsPlaceholder')}
            value={symptoms}
            onChangeText={setSymptoms}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <Button
          title={t('common.submit')}
          onPress={handleSubmit}
          fullWidth
          size="large"
          disabled={!isFormValid}
          loading={isSubmitting}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },
  hospitalCard: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  hospitalName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  hospitalAddress: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  patientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.sm,
  },
  patientInfo: {
    marginLeft: spacing.md,
  },
  patientName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  patientRelation: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
  optionTextActive: {
    color: colors.white,
  },
  datesContainer: {
    gap: spacing.sm,
  },
  dateCard: {
    width: 70,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  dateCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateWeekday: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  dateDay: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  dateMonth: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  dateTextActive: {
    color: colors.white,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeCard: {
    width: '30%',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
  },
  timeTextActive: {
    color: colors.white,
  },
  bottomPadding: {
    height: 100,
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: typography.fontSize.md,
    color: colors.textTertiary,
  },
});
