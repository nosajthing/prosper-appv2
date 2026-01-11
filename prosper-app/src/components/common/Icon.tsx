import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';

// Simple icon component using emoji/unicode as placeholder
// In production, you would use @expo/vector-icons or custom SVG icons

const iconMap: Record<string, string> = {
  // Navigation
  'home': '🏠',
  'home-outline': '🏡',
  'message': '💬',
  'message-outline': '💭',
  'user': '👤',
  'user-outline': '👥',

  // Quick Actions
  'credit-card': '💳',
  'file-search': '🔍',
  'calendar-check': '📅',
  'file-document-edit': '📝',

  // Services
  'hospital-building': '🏥',
  'file-document-check': '✅',
  'pill': '💊',
  'headset': '🎧',
  'credit-card-check': '✔️',
  'gift': '🎁',

  // Benefits
  'medical-bag': '🩺',
  'tooth': '🦷',
  'eye': '👁️',
  'baby-carriage': '👶',
  'heart-pulse': '❤️',

  // General
  'chevron-right': '›',
  'chevron-left': '‹',
  'chevron-down': '⌄',
  'chevron-up': '⌃',
  'close': '✕',
  'check': '✓',
  'plus': '+',
  'minus': '-',
  'search': '🔍',
  'filter': '⚙️',
  'camera': '📷',
  'image': '🖼️',
  'upload': '⬆️',
  'download': '⬇️',
  'phone': '📞',
  'email': '✉️',
  'location': '📍',
  'clock': '🕐',
  'calendar': '📆',
  'star': '⭐',
  'star-outline': '☆',
  'heart': '❤️',
  'heart-outline': '♡',
  'bell': '🔔',
  'settings': '⚙️',
  'info': 'ℹ️',
  'warning': '⚠️',
  'error': '❌',
  'success': '✅',
  'edit': '✏️',
  'delete': '🗑️',
  'share': '📤',
  'copy': '📋',
  'refresh': '🔄',
  'video': '📹',
  'signature': '✍️',
  'document': '📄',
  'folder': '📁',
  'lock': '🔒',
  'unlock': '🔓',
  'qr-code': '📱',
  'language': '🌐',
};

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: object;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = colors.textPrimary,
  style,
}) => {
  const emoji = iconMap[name] || '•';

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Text style={[styles.icon, { fontSize: size * 0.8, color }]}>
        {emoji}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textAlign: 'center',
  },
});
