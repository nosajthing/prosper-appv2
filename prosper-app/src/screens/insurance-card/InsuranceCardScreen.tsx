import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useAuth, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { FamilyMemberType } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const familyMemberTypes: FamilyMemberType[] = ['self', 'spouse', 'parent', 'child'];

export const InsuranceCardScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t, isZh } = useLanguage();
  const { familyMembers, selectedFamilyMember, selectFamilyMemberByType } = useAuth();
  const { currentCard } = useInsurance();
  const [showEnlarged, setShowEnlarged] = useState(false);

  const getFamilyMemberLabel = (type: FamilyMemberType): string => {
    return t(`familyMembers.${type}`);
  };

  const hasMemberOfType = (type: FamilyMemberType): boolean => {
    return familyMembers.some(m => m.type === type);
  };

  if (!currentCard) {
    return (
      <Screen>
        <Header title={t('insurance.viewCard')} showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('common.noData')}</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title={t('insurance.viewCard')} showBack />

      {/* Family Member Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
        >
          {familyMemberTypes.map((type) => {
            const isActive = selectedFamilyMember.type === type;
            const hasMembers = hasMemberOfType(type);

            if (!hasMembers) return null;

            return (
              <TouchableOpacity
                key={type}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => selectFamilyMemberByType(type)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {getFamilyMemberLabel(type)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Insurance Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => setShowEnlarged(true)}
          activeOpacity={0.9}
        >
          <View style={styles.cardGradient}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLogo}>Prosper</Text>
              <Icon name="credit-card" size={24} color="rgba(255,255,255,0.8)" />
            </View>

            <View style={styles.cardBody}>
              <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>{t('insurance.memberName')}</Text>
                <Text style={styles.cardValue}>
                  {isZh ? currentCard.memberName : currentCard.memberNameEn}
                </Text>
              </View>

              <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>{t('insurance.memberId')}</Text>
                <Text style={styles.cardValue}>{currentCard.memberId}</Text>
              </View>

              <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>{t('insurance.companyName')}</Text>
                <Text style={styles.cardValueSmall}>
                  {isZh ? currentCard.company : currentCard.companyEn}
                </Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <View style={styles.cardFooterRow}>
                <Text style={styles.cardFooterLabel}>{t('insurance.validPeriod')}</Text>
                <Text style={styles.cardFooterValue}>
                  {currentCard.validFrom} - {currentCard.validTo}
                </Text>
              </View>
            </View>

            <View style={styles.enlargeHint}>
              <Icon name="search" size={16} color="rgba(255,255,255,0.6)" />
              <Text style={styles.enlargeHintText}>{t('insurance.enlargeCard')}</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Card Details */}
        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>{t('insurance.cardPackage')}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('insurance.policyNumber')}</Text>
            <Text style={styles.detailValue}>{currentCard.policyNumber}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('insurance.dateOfBirth')}</Text>
            <Text style={styles.detailValue}>{currentCard.dateOfBirth}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{t('insurance.companyName')}</Text>
            <Text style={styles.detailValue}>
              {isZh ? currentCard.company : currentCard.companyEn}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Enlarged Card Modal */}
      <Modal
        visible={showEnlarged}
        transparent
        animationType="fade"
        onRequestClose={() => setShowEnlarged(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowEnlarged(false)}
        >
          <View style={styles.enlargedCard}>
            <View style={styles.cardGradient}>
              <View style={styles.cardHeader}>
                <Text style={[styles.cardLogo, styles.enlargedText]}>Prosper</Text>
              </View>

              <View style={styles.enlargedCardBody}>
                <View style={styles.enlargedRow}>
                  <Text style={[styles.cardLabel, styles.enlargedLabel]}>{t('insurance.memberName')}</Text>
                  <Text style={[styles.cardValue, styles.enlargedValue]}>
                    {isZh ? currentCard.memberName : currentCard.memberNameEn}
                  </Text>
                </View>

                <View style={styles.enlargedRow}>
                  <Text style={[styles.cardLabel, styles.enlargedLabel]}>{t('insurance.memberId')}</Text>
                  <Text style={[styles.cardValue, styles.enlargedValue]}>{currentCard.memberId}</Text>
                </View>

                <View style={styles.enlargedRow}>
                  <Text style={[styles.cardLabel, styles.enlargedLabel]}>{t('insurance.policyNumber')}</Text>
                  <Text style={[styles.cardValue, styles.enlargedValue]}>{currentCard.policyNumber}</Text>
                </View>

                <View style={styles.enlargedRow}>
                  <Text style={[styles.cardLabel, styles.enlargedLabel]}>{t('insurance.dateOfBirth')}</Text>
                  <Text style={[styles.cardValue, styles.enlargedValue]}>{currentCard.dateOfBirth}</Text>
                </View>

                <View style={styles.enlargedRow}>
                  <Text style={[styles.cardLabel, styles.enlargedLabel]}>{t('insurance.validPeriod')}</Text>
                  <Text style={[styles.cardValue, styles.enlargedValue]}>
                    {currentCard.validFrom} - {currentCard.validTo}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowEnlarged(false)}
          >
            <Icon name="close" size={28} color={colors.white} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  tabsContainer: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabsContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    marginRight: spacing.sm,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  tabTextActive: {
    color: colors.white,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },
  card: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    ...shadows.lg,
  },
  cardGradient: {
    backgroundColor: colors.primary,
    padding: spacing.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  cardLogo: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  cardBody: {
    marginBottom: spacing.lg,
  },
  cardRow: {
    marginBottom: spacing.md,
  },
  cardLabel: {
    fontSize: typography.fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 2,
  },
  cardValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  cardValueSmall: {
    fontSize: typography.fontSize.sm,
    color: colors.white,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: spacing.md,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardFooterLabel: {
    fontSize: typography.fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  cardFooterValue: {
    fontSize: typography.fontSize.sm,
    color: colors.white,
  },
  enlargeHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  enlargeHintText: {
    fontSize: typography.fontSize.xs,
    color: 'rgba(255,255,255,0.6)',
  },
  detailsCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    ...shadows.sm,
  },
  detailsTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  detailLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    fontWeight: typography.fontWeight.medium,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.md,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enlargedCard: {
    width: SCREEN_WIDTH - spacing['3xl'] * 2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.xl,
  },
  enlargedText: {
    fontSize: typography.fontSize['3xl'],
  },
  enlargedCardBody: {
    marginTop: spacing.xl,
  },
  enlargedRow: {
    marginBottom: spacing.lg,
  },
  enlargedLabel: {
    fontSize: typography.fontSize.sm,
    marginBottom: spacing.xs,
  },
  enlargedValue: {
    fontSize: typography.fontSize.xl,
  },
  closeButton: {
    position: 'absolute',
    top: spacing['4xl'],
    right: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
