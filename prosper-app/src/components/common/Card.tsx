import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: keyof typeof spacing | number;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  borderless?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  style,
  padding = 'lg',
  shadow = 'sm',
  borderless = false,
}) => {
  const paddingValue = typeof padding === 'number' ? padding : spacing[padding];
  const shadowStyle = shadow !== 'none' ? shadows[shadow] : {};

  const cardStyle = [
    styles.card,
    shadowStyle,
    borderless && styles.borderless,
    { padding: paddingValue },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity style={cardStyle} onPress={onPress} activeOpacity={0.7}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  borderless: {
    borderWidth: 0,
  },
});
