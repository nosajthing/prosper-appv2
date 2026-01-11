import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useAuth, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { FamilyMemberType, BenefitCategory } from '../../types';

const familyMemberTypes: FamilyMemberType[] = ['self', 'spouse', 'parent', 'child'];

export const BenefitsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { t, isZh } = useLanguage();
  const { familyMembers, selectedFamilyMember, selectFamilyMemberByType } = useAuth();
  const { benefitPlan } = useInsurance();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const getFamilyMemberLabel = (type: FamilyMemberType): string => {
    return t(`familyMembers.${type}`);
  };

  const hasMemberOfType = (type: FamilyMemberType): boolean => {
    return familyMembers.some(m => m.type === type);
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  const formatCurrency = (amount: number, currency: string = 'CNY'): string => {
    const symbol = currency === 'CNY' ? '¥' : currency === 'USD' ? '$' : currency;
    return `${symbol}${amount.toLocaleString()}`;
  };

  const getProgressPercentage = (used: number, limit: number): number => {
    return Math.min((used / limit) * 100, 100);
  };

  if (!benefitPlan) {
    return (
      <Screen>
        <Header title={t('benefits.title')} showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('common.noData')}</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header title={t('benefits.title')} showBack />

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
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>{t('benefits.yearlyExpense')}</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(benefitPlan.yearlyExpense, benefitPlan.currency)}
              </Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>{t('benefits.insuranceReimbursed')}</Text>
              <Text style={[styles.summaryValue, styles.summaryValueSuccess]}>
                {formatCurrency(benefitPlan.yearlyReimbursed, benefitPlan.currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* Benefit Categories */}
        <Text style={styles.sectionTitle}>{t('benefits.details')}</Text>

        {benefitPlan.categories.map((category) => (
          <View key={category.id} style={styles.categoryCard}>
            <TouchableOpacity
              style={styles.categoryHeader}
              onPress={() => toggleCategory(category.id)}
            >
              <View style={styles.categoryHeaderLeft}>
                <View style={styles.categoryIcon}>
                  <Icon name={category.icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>
                    {isZh ? category.name : category.nameEn}
                  </Text>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${getProgressPercentage(category.used, category.limit)}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.progressText}>
                      {formatCurrency(category.used)} / {formatCurrency(category.limit)}
                    </Text>
                  </View>
                </View>
              </View>
              <Icon
                name={expandedCategory === category.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>

            {expandedCategory === category.id && (
              <View style={styles.categoryDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.limit')}</Text>
                  <Text style={styles.detailValue}>
                    {formatCurrency(category.limit, category.currency)}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.used')}</Text>
                  <Text style={styles.detailValue}>
                    {formatCurrency(category.used, category.currency)}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.remaining')}</Text>
                  <Text style={[styles.detailValue, styles.detailValuePrimary]}>
                    {formatCurrency(category.limit - category.used, category.currency)}
                  </Text>
                </View>
                <View style={styles.detailDivider} />
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.directBillingBenefit')}</Text>
                  <Text style={styles.detailValue}>
                    {category.directBilling ? t('benefits.yes') : t('benefits.no')}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.requiresPreAuth')}</Text>
                  <Text style={styles.detailValue}>
                    {category.requiresPreAuth ? t('benefits.yes') : t('benefits.no')}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.reimbursementRate')}</Text>
                  <Text style={styles.detailValue}>{category.reimbursementRate}%</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{t('benefits.maxClaims')}</Text>
                  <Text style={styles.detailValue}>
                    {category.maxClaims === null ? t('benefits.unlimited') : category.maxClaims}
                  </Text>
                </View>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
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
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.lg,
  },
  summaryLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  summaryValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  summaryValueSuccess: {
    color: colors.success,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  categoryCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.sm,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  categoryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.divider,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    minWidth: 100,
    textAlign: 'right',
  },
  categoryDetails: {
    padding: spacing.lg,
    paddingTop: 0,
    backgroundColor: colors.background,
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
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  detailValuePrimary: {
    color: colors.primary,
  },
  detailDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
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
