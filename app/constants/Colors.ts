/**
 * Below are the colors that are used in the app.
 * The colors are defined in a way that allows for easy customization.
 */
const tintColorLight = '#059669'; // Emerald green
const tintColorDark = '#fff';

export default {
  light: {
    text: '#000',
    background: '#E0F2FE', // Sky blue background
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#fff',
    background: '#1a2e05', // Dark emerald background
    tint: tintColorDark,
    icon: '#9BA1AB',
    tabIconDefault: '#9BA1AB',
    tabIconSelected: tintColorDark,
  },
  // Custom theme colors
  emerald: {
    primary: '#059669',      // Emerald green
    secondary: '#047857',    // Darker emerald
    accent: '#F59E0B',       // Soft gold
    light: '#ECFDF5',        // Light emerald
    lighter: '#E0F2FE',      // Sky blue (light theme background)
    dark: '#065F46',         // Deep emerald
  },
  neutral: {
    white: '#FFFFFF',
    grayLight: '#F3F4F6',
    gray: '#E5E7EB',
    grayDark: '#6B7280',
    black: '#111827',
  }
};