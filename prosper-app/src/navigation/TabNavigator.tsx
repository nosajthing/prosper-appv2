import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabParamList } from './types';
import { HomeStack } from './HomeStack';
import { MessagesStack } from './MessagesStack';
import { MeStack } from './MeStack';
import { useLanguage } from '../context/AppContext';
import { useInsurance } from '../context/AppContext';
import { colors, spacing, typography } from '../theme';
import { Icon } from '../components/common/Icon';

const Tab = createBottomTabNavigator<TabParamList>();

interface TabBarIconProps {
  focused: boolean;
  icon: string;
  iconOutline: string;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ focused, icon, iconOutline }) => (
  <Icon
    name={focused ? icon : iconOutline}
    size={24}
    color={focused ? colors.tabActive : colors.tabInactive}
  />
);

export const TabNavigator: React.FC = () => {
  const { t } = useLanguage();
  const { unreadCount } = useInsurance();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} icon="home" iconOutline="home-outline" />
          ),
        }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesStack}
        options={{
          tabBarLabel: t('tabs.messages'),
          tabBarIcon: ({ focused }) => (
            <View>
              <TabBarIcon focused={focused} icon="message" iconOutline="message-outline" />
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Me"
        component={MeStack}
        options={{
          tabBarLabel: t('tabs.me'),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} icon="user" iconOutline="user-outline" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
    height: 60,
  },
  tabBarLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    marginTop: 2,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '600',
  },
});
