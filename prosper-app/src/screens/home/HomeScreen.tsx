import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useAuth, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';
import { quickActions, homeServices } from '../../data';
import { format } from 'date-fns';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t, isZh } = useLanguage();
  const { user, selectedFamilyMember } = useAuth();
  const { currentCard, upcomingAppointment } = useInsurance();

  const handleQuickAction = (route: string) => {
    (navigation as any).navigate(route);
  };

  const handleService = (route: string) => {
    (navigation as any).navigate(route);
  };

  return (
    <Screen scrollable>
      <Header showLanguageToggle />

      {/* Greeting */}
      <View style={styles.greetingContainer}>
        <View style={styles.greetingLeft}>
          <Text style={styles.greeting}>
            {t('home.greeting')}，{isZh ? user.name : user.nameEn}
          </Text>
          <Text style={styles.greetingSub}>
            {isZh ? selectedFamilyMember.relationship : selectedFamilyMember.relationshipEn}
          </Text>
        </View>
        <TouchableOpacity>
          <Image
            source={{ uri: user.avatar }}
            style={styles.avatar}
            defaultSource={require('../../assets/placeholder-avatar.png')}
          />
        </TouchableOpacity>
      </View>

      {/* Insurance Card Preview */}
      {currentCard && (
        <TouchableOpacity
          style={styles.cardPreview}
          onPress={() => navigation.navigate('InsuranceCard')}
        >
          <View style={styles.cardGradient}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Prosper</Text>
              <Text style={styles.cardSubtitle}>
                {isZh ? currentCard.company : currentCard.companyEn}
              </Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardName}>
                {isZh ? currentCard.memberName : currentCard.memberNameEn}
              </Text>
              <Text style={styles.cardNumber}>{currentCard.cardNumber}</Text>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.cardValid}>
                {t('insurance.validPeriod')}: {currentCard.validFrom} - {currentCard.validTo}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}

      {/* Upcoming Appointment */}
      {upcomingAppointment && (
        <View style={styles.appointmentCard}>
          <View style={styles.appointmentHeader}>
            <Icon name="calendar-check" size={20} color={colors.primary} />
            <Text style={styles.appointmentTitle}>{t('home.upcomingAppointment')}</Text>
          </View>
          <View style={styles.appointmentBody}>
            <Text style={styles.appointmentHospital}>
              {isZh ? upcomingAppointment.hospitalName : upcomingAppointment.hospitalNameEn}
            </Text>
            <Text style={styles.appointmentTime}>
              {upcomingAppointment.appointmentDate} {upcomingAppointment.appointmentTime}
            </Text>
          </View>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('home.quickActions')}</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickActionItem}
              onPress={() => handleQuickAction(action.route)}
            >
              <View style={styles.quickActionIcon}>
                <Icon name={action.icon} size={28} color={colors.primary} />
              </View>
              <Text style={styles.quickActionText}>
                {isZh ? action.name : action.nameEn}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Services */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('home.services')}</Text>
        <View style={styles.servicesGrid}>
          {homeServices.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceItem}
              onPress={() => handleService(service.route)}
            >
              <View style={styles.serviceIcon}>
                <Icon name={service.icon} size={24} color={colors.primary} />
              </View>
              <Text style={styles.serviceText} numberOfLines={2}>
                {isZh ? service.name : service.nameEn}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  greetingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  greetingLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  greetingSub: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.border,
  },
  cardPreview: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.lg,
  },
  cardGradient: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
  },
  cardHeader: {
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  cardSubtitle: {
    fontSize: typography.fontSize.xs,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  cardBody: {
    marginBottom: spacing.md,
  },
  cardName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  cardNumber: {
    fontSize: typography.fontSize.md,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing.xs,
    letterSpacing: 2,
  },
  cardFooter: {},
  cardValid: {
    fontSize: typography.fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  appointmentCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    ...shadows.sm,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  appointmentTitle: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
    marginLeft: spacing.sm,
  },
  appointmentBody: {},
  appointmentHospital: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  appointmentTime: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
  },
  quickActionItem: {
    flex: 1,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickActionText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
  },
  serviceItem: {
    width: '33.33%',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  serviceText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  bottomPadding: {
    height: spacing['2xl'],
  },
});
