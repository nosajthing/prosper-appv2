import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/common/Button';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;
type RouteProps = RouteProp<HomeStackParamList, 'AppointmentSuccess'>;

export const AppointmentSuccessScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { t, isZh } = useLanguage();
  const { appointments } = useInsurance();

  const appointment = appointments.find(a => a.id === route.params.appointmentId);

  const handleGoHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'HomeMain' }],
      })
    );
  };

  const handleViewRecords = () => {
    // Navigate to Me tab -> Appointment Records
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'HomeMain' }],
      })
    );
  };

  if (!appointment) {
    return (
      <Screen>
        <View style={styles.container}>
          <Text style={styles.errorText}>{t('common.error')}</Text>
          <Button
            title={t('common.back')}
            onPress={handleGoHome}
            variant="primary"
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.container}>
        {/* Success Icon */}
        <View style={styles.successIcon}>
          <Icon name="check" size={48} color={colors.white} />
        </View>

        <Text style={styles.title}>{t('directBilling.appointmentSuccess')}</Text>
        <Text style={styles.subtitle}>
          {isZh
            ? '您的预约已成功提交，请按时就诊'
            : 'Your appointment has been confirmed'}
        </Text>

        {/* Appointment Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('directBilling.appointmentNumber')}</Text>
            <Text style={styles.detailValue}>{appointment.id.toUpperCase()}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('directBilling.hospital')}</Text>
            <Text style={styles.detailValue}>
              {isZh ? appointment.hospitalName : appointment.hospitalNameEn}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('directBilling.department')}</Text>
            <Text style={styles.detailValue}>
              {isZh ? appointment.department : appointment.departmentEn}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('directBilling.patient')}</Text>
            <Text style={styles.detailValue}>
              {isZh ? appointment.patientName : appointment.patientNameEn}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('directBilling.appointmentTime')}</Text>
            <Text style={[styles.detailValue, styles.detailValueHighlight]}>
              {appointment.appointmentDate} {appointment.appointmentTime}
            </Text>
          </View>
        </View>

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Icon name="info" size={20} color={colors.primary} />
          <Text style={styles.noticeText}>
            {isZh
              ? '请携带有效证件和保险卡按时就诊，如需取消或改期请提前联系医院'
              : 'Please bring valid ID and insurance card. Contact hospital in advance for cancellation or rescheduling.'}
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title={isZh ? '返回首页' : 'Go Home'}
            onPress={handleGoHome}
            fullWidth
            size="large"
          />
          <Button
            title={isZh ? '查看预约记录' : 'View Records'}
            onPress={handleViewRecords}
            variant="outline"
            fullWidth
            size="large"
          />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing['3xl'],
    marginBottom: spacing.xl,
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
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  detailsCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.md,
  },
  detailValueHighlight: {
    color: colors.primary,
    fontWeight: typography.fontWeight.semibold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.sm,
  },
  noticeCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.primaryBg,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  noticeText: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    lineHeight: 20,
  },
  actions: {
    width: '100%',
    gap: spacing.md,
  },
  errorText: {
    fontSize: typography.fontSize.md,
    color: colors.error,
    marginBottom: spacing.lg,
  },
});
