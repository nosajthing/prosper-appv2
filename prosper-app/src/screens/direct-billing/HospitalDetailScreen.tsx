import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/common/Button';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;
type RouteProps = RouteProp<HomeStackParamList, 'HospitalDetail'>;

export const HospitalDetailScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { t, isZh } = useLanguage();
  const { hospitals, favoriteHospitals, toggleFavoriteHospital } = useInsurance();

  const hospital = hospitals.find(h => h.id === route.params.hospitalId);

  if (!hospital) {
    return (
      <Screen>
        <Header title={t('directBilling.hospitalDetail')} showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('common.noData')}</Text>
        </View>
      </Screen>
    );
  }

  const isFavorite = favoriteHospitals.some(h => h.id === hospital.id);

  const handleCall = () => {
    Linking.openURL(`tel:${hospital.phone}`);
  };

  const handleMakeAppointment = () => {
    navigation.navigate('AppointmentForm', { hospitalId: hospital.id });
  };

  return (
    <Screen>
      <Header
        title={t('directBilling.hospitalDetail')}
        showBack
        rightComponent={
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavoriteHospital(hospital.id)}
          >
            <Icon
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? colors.error : colors.textSecondary}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.content}>
        {/* Hospital Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.headerRow}>
            <Text style={styles.hospitalName}>
              {isZh ? hospital.name : hospital.nameEn}
            </Text>
            {hospital.isPreferred && (
              <View style={styles.preferredBadge}>
                <Icon name="star" size={12} color={colors.warning} />
                <Text style={styles.preferredText}>
                  {isZh ? '优选' : 'Preferred'}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.metaRow}>
            <View style={[
              styles.typeTag,
              hospital.type === 'private' && styles.typeTagPrivate,
            ]}>
              <Text style={[
                styles.typeTagText,
                hospital.type === 'private' && styles.typeTagTextPrivate,
              ]}>
                {hospital.type === 'public' ? '公立医院' : '私立医院'}
              </Text>
            </View>
            <Text style={styles.gradeText}>{hospital.grade}</Text>
          </View>

          <View style={styles.tagsRow}>
            {(isZh ? hospital.tags : hospital.tagsEn).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contact Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {isZh ? '联系信息' : 'Contact Info'}
          </Text>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Icon name="location" size={20} color={colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>
                {isZh ? '地址' : 'Address'}
              </Text>
              <Text style={styles.infoValue}>
                {isZh ? hospital.address : hospital.addressEn}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.infoRow} onPress={handleCall}>
            <View style={styles.infoIcon}>
              <Icon name="phone" size={20} color={colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>
                {isZh ? '电话' : 'Phone'}
              </Text>
              <Text style={[styles.infoValue, styles.infoValueLink]}>
                {hospital.phone}
              </Text>
            </View>
            <Icon name="chevron-right" size={20} color={colors.textTertiary} />
          </TouchableOpacity>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Icon name="clock" size={20} color={colors.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>
                {isZh ? '24小时急诊' : '24h Emergency'}
              </Text>
              <Text style={styles.infoValue}>
                {hospital.has24hER
                  ? (isZh ? '提供' : 'Available')
                  : (isZh ? '不提供' : 'Not Available')}
              </Text>
            </View>
          </View>
        </View>

        {/* Departments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {isZh ? '科室' : 'Departments'}
          </Text>

          <View style={styles.departmentsGrid}>
            {hospital.departments.map((dept) => (
              <View key={dept.id} style={styles.departmentItem}>
                <Text style={styles.departmentText}>
                  {isZh ? dept.name : dept.nameEn}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Booking Info */}
        {hospital.requiresProsperBooking && (
          <View style={styles.noticeCard}>
            <Icon name="info" size={20} color={colors.warning} />
            <Text style={styles.noticeText}>
              {isZh
                ? '此医院需要通过Prosper预约才能享受直付服务'
                : 'This hospital requires Prosper booking for direct billing'}
            </Text>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <Button
          title={t('directBilling.makeAppointment')}
          onPress={handleMakeAppointment}
          fullWidth
          size="large"
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  infoCard: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  hospitalName: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.md,
  },
  preferredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
    gap: 4,
  },
  preferredText: {
    fontSize: typography.fontSize.xs,
    color: colors.warning,
    fontWeight: typography.fontWeight.medium,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeTag: {
    backgroundColor: colors.infoBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
  },
  typeTagPrivate: {
    backgroundColor: colors.warningBg,
  },
  typeTagText: {
    fontSize: typography.fontSize.xs,
    color: colors.info,
    fontWeight: typography.fontWeight.medium,
  },
  typeTagTextPrivate: {
    color: colors.warning,
  },
  gradeText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
  },
  tagText: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  section: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  infoValueLink: {
    color: colors.primary,
  },
  departmentsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  departmentItem: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  departmentText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.warningBg,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  noticeText: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    color: colors.warning,
    lineHeight: 20,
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
  favoriteButton: {
    padding: spacing.xs,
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
