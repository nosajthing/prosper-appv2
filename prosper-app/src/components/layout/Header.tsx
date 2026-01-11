import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Icon } from '../common/Icon';
import { useLanguage } from '../../context/AppContext';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showLanguageToggle?: boolean;
  rightComponent?: React.ReactNode;
  transparent?: boolean;
  style?: ViewStyle;
  onBackPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  showLanguageToggle = false,
  rightComponent,
  transparent = false,
  style,
  onBackPress,
}) => {
  const navigation = useNavigation();
  const { language, toggleLanguage } = useLanguage();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={[
      styles.container,
      transparent && styles.transparent,
      style,
    ]}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icon name="chevron-left" size={28} color={colors.textPrimary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerContainer}>
        {title && <Text style={styles.title} numberOfLines={1}>{title}</Text>}
      </View>

      <View style={styles.rightContainer}>
        {showLanguageToggle && (
          <TouchableOpacity
            style={styles.languageToggle}
            onPress={toggleLanguage}
          >
            <Text style={[
              styles.languageText,
              language === 'zh' && styles.languageActive,
            ]}>
              中
            </Text>
            <Text style={styles.languageDivider}>|</Text>
            <Text style={[
              styles.languageText,
              language === 'en' && styles.languageActive,
            ]}>
              EN
            </Text>
          </TouchableOpacity>
        )}
        {rightComponent}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 2,
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  backButton: {
    padding: spacing.xs,
    marginLeft: -spacing.xs,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  languageText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  languageActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
  },
  languageDivider: {
    color: colors.border,
    marginHorizontal: spacing.xs,
  },
});
