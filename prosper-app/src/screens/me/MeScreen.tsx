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
import { MeStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<MeStackParamList>;

interface MenuItem {
  id: string;
  icon: string;
  labelKey: string;
  route: keyof MeStackParamList;
  badge?: number;
}

const menuItems: MenuItem[] = [
  { id: '1', icon: 'calendar', labelKey: 'me.appointmentRecords', route: 'AppointmentRecords' },
  { id: '2', icon: 'file-document-check', labelKey: 'me.preAuthRecords', route: 'PreAuthRecords' },
  { id: '3', icon: 'file-document-edit', labelKey: 'me.claimRecords', route: 'ClaimRecords' },
  { id: '4', icon: 'user', labelKey: 'me.personalInfo', route: 'PersonalInfo' },
  { id: '5', icon: 'document', labelKey: 'me.idDocuments', route: 'IDDocuments' },
  { id: '6', icon: 'heart', labelKey: 'me.favoriteHospitals', route: 'FavoriteHospitals' },
  { id: '7', icon: 'edit', labelKey: 'me.feedback', route: 'Feedback' },
  { id: '8', icon: 'settings', labelKey: 'me.settings', route: 'Settings' },
];

export const MeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t, isZh } = useLanguage();
  const { user, selectedFamilyMember } = useAuth();
  const { currentCard, claims, appointments, preAuths } = useInsurance();

  const pendingClaimsCount = claims.filter(c => c.status === 'pending' || c.status === 'processing').length;
  const pendingPreAuthsCount = preAuths.filter(p => p.status === 'pending').length;

  const handleMenuPress = (route: keyof MeStackParamList) => {
    navigation.navigate(route as any);
  };

  const renderMenuItem = (item: MenuItem) => {
    let badge = 0;
    if (item.route === 'ClaimRecords') badge = pendingClaimsCount;
    if (item.route === 'PreAuthRecords') badge = pendingPreAuthsCount;

    return (
      <TouchableOpacity
        key={item.id}
        style={styles.menuItem}
        onPress={() => handleMenuPress(item.route)}
      >
        <View style={styles.menuItemLeft}>
          <View style={styles.menuIcon}>
            <Icon name={item.icon} size={22} color={colors.primary} />
          </View>
          <Text style={styles.menuLabel}>{t(item.labelKey)}</Text>
        </View>
        <View style={styles.menuItemRight}>
          {badge > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          )}
          <Icon name="chevron-right" size={20} color={colors.textTertiary} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Screen scrollable>
      <Header showLanguageToggle />

      {/* Profile Card */}
      <TouchableOpacity
        style={styles.profileCard}
        onPress={() => navigation.navigate('Profile')}
      >
        <Image
          source={{ uri: user.avatar }}
          style={styles.avatar}
          defaultSource={require('../../assets/placeholder-avatar.png')}
        />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>
            {isZh ? user.name : user.nameEn}
          </Text>
          <Text style={styles.profileSub}>
            {isZh ? user.company : user.companyEn}
          </Text>
        </View>
        <Icon name="chevron-right" size={24} color={colors.textTertiary} />
      </TouchableOpacity>

      {/* Insurance Card Preview */}
      {currentCard && (
        <TouchableOpacity
          style={styles.cardPreview}
          onPress={() => navigation.navigate('SwitchCard' as any)}
        >
          <View style={styles.cardPreviewLeft}>
            <View style={styles.cardMini}>
              <Text style={styles.cardMiniText}>Prosper</Text>
            </View>
            <View style={styles.cardPreviewInfo}>
              <Text style={styles.cardPreviewName}>
                {isZh ? currentCard.memberName : currentCard.memberNameEn}
              </Text>
              <Text style={styles.cardPreviewNumber}>
                {currentCard.memberId}
              </Text>
            </View>
          </View>
          <View style={styles.switchButton}>
            <Text style={styles.switchButtonText}>{t('me.switchCard')}</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Menu List */}
      <View style={styles.menuContainer}>
        {menuItems.map(renderMenuItem)}
      </View>

      {/* Version */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>{t('me.version')} 1.0.0</Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.border,
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  profileName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  profileSub: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  cardPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  cardPreviewLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardMini: {
    width: 48,
    height: 32,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMiniText: {
    fontSize: 8,
    fontWeight: '700',
    color: colors.white,
  },
  cardPreviewInfo: {
    marginLeft: spacing.md,
  },
  cardPreviewName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  cardPreviewNumber: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  switchButton: {
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  switchButtonText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  menuContainer: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginRight: spacing.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.white,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
    marginBottom: spacing['3xl'],
  },
  versionText: {
    fontSize: typography.fontSize.sm,
    color: colors.textTertiary,
  },
});
