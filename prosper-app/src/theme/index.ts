export { colors } from './colors';
export { typography, textStyles } from './typography';
export { spacing, borderRadius, shadows } from './spacing';

// Combined theme object for convenience
export const theme = {
  colors: require('./colors').colors,
  typography: require('./typography').typography,
  textStyles: require('./typography').textStyles,
  spacing: require('./spacing').spacing,
  borderRadius: require('./spacing').borderRadius,
  shadows: require('./spacing').shadows,
};
