import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { MessagesStackParamList } from '../../navigation/types';
import { format, parseISO } from 'date-fns';

type RouteProps = RouteProp<MessagesStackParamList, 'NotificationDetail'>;

export const NotificationDetailScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const { t, isZh } = useLanguage();
  const { notifications } = useInsurance();

  const notification = notifications.find(n => n.id === route.params.notificationId);

  if (!notification) {
    return (
      <Screen>
        <Header title={t('messages.title')} showBack />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>{t('common.noData')}</Text>
        </View>
      </Screen>
    );
  }

  const createdDate = parseISO(notification.createdAt);

  return (
    <Screen scrollable>
      <Header title={t('messages.title')} showBack />

      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {isZh ? notification.title : notification.titleEn}
            </Text>
            <Text style={styles.time}>
              {format(createdDate, 'yyyy-MM-dd HH:mm')}
            </Text>
          </View>

          <View style={styles.body}>
            <Text style={styles.message}>
              {isZh ? notification.message : notification.messageEn}
            </Text>
          </View>

          <View style={styles.typeTag}>
            <Text style={styles.typeText}>
              {t(`messages.types.${notification.type}`)}
            </Text>
          </View>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  time: {
    fontSize: typography.fontSize.sm,
    color: colors.textTertiary,
  },
  body: {
    marginBottom: spacing.lg,
  },
  message: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  typeTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  typeText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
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
