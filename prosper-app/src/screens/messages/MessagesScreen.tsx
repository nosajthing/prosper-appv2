import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { MessagesStackParamList } from '../../navigation/types';
import { Notification, NotificationType } from '../../types';
import { format, parseISO } from 'date-fns';

type NavigationProp = NativeStackNavigationProp<MessagesStackParamList>;

const getNotificationIcon = (type: NotificationType): string => {
  switch (type) {
    case 'appointment':
      return 'calendar-check';
    case 'claim':
      return 'file-document-edit';
    case 'preAuth':
      return 'file-document-check';
    case 'billing':
      return 'credit-card';
    case 'system':
      return 'bell';
    default:
      return 'bell';
  }
};

const getNotificationColor = (type: NotificationType): string => {
  switch (type) {
    case 'appointment':
      return colors.primary;
    case 'claim':
      return colors.success;
    case 'preAuth':
      return colors.warning;
    case 'billing':
      return colors.info;
    case 'system':
      return colors.textSecondary;
    default:
      return colors.textSecondary;
  }
};

export const MessagesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t, isZh } = useLanguage();
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useInsurance();

  const handleNotificationPress = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    navigation.navigate('NotificationDetail', { notificationId: notification.id });
  };

  const renderNotification = ({ item }: { item: Notification }) => {
    const icon = getNotificationIcon(item.type);
    const iconColor = getNotificationColor(item.type);
    const createdDate = parseISO(item.createdAt);

    return (
      <TouchableOpacity
        style={[styles.notificationItem, !item.read && styles.unread]}
        onPress={() => handleNotificationPress(item)}
      >
        <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
          <Icon name={icon} size={24} color={iconColor} />
        </View>
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <Text style={styles.notificationTitle} numberOfLines={1}>
              {isZh ? item.title : item.titleEn}
            </Text>
            <Text style={styles.notificationTime}>
              {format(createdDate, 'MM/dd HH:mm')}
            </Text>
          </View>
          <Text style={styles.notificationMessage} numberOfLines={2}>
            {isZh ? item.message : item.messageEn}
          </Text>
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </TouchableOpacity>
    );
  };

  const ListHeaderComponent = () => (
    <View style={styles.listHeader}>
      <Text style={styles.headerTitle}>{t('messages.notifications')}</Text>
      {unreadCount > 0 && (
        <TouchableOpacity onPress={markAllAsRead}>
          <Text style={styles.markAllRead}>{t('messages.markAllRead')}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Icon name="message-outline" size={64} color={colors.textTertiary} />
      <Text style={styles.emptyText}>{t('messages.noMessages')}</Text>
    </View>
  );

  return (
    <Screen>
      <Header title={t('messages.title')} />

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  markAllRead: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.sm,
  },
  unread: {
    backgroundColor: colors.primaryBg,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  notificationTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    flex: 1,
  },
  notificationTime: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    marginLeft: spacing.sm,
  },
  notificationMessage: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginLeft: spacing.sm,
    marginTop: spacing.xs,
  },
  separator: {
    height: spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['6xl'],
  },
  emptyText: {
    fontSize: typography.fontSize.md,
    color: colors.textTertiary,
    marginTop: spacing.lg,
  },
});
