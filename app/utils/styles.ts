import { StyleSheet } from 'react-native';

// Reusable styles for consistent UI across the app
export const commonStyles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4', // Light emerald background
    padding: 16,
  },
  centeredContainer: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  
  // Card styles
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  cardWithBorder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#059669',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  
  // Text styles
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#059669',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 16,
    fontFamily: 'sans-serif-medium',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#059669',
  },
  bodyText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    color: '#6B7280',
  },
  
  // Button styles
  primaryButton: {
    backgroundColor: '#059669',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  secondaryButton: {
    backgroundColor: '#ECFDF5',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#059669',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#059669',
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Pattern elements
  patternLine: {
    height: 2,
    width: 100,
    backgroundColor: '#059669',
    marginTop: 12,
    borderRadius: 2,
    alignSelf: 'center',
  },
  
  // Spacing
  spacerSmall: {
    height: 8,
  },
  spacerMedium: {
    height: 16,
  },
  spacerLarge: {
    height: 24,
  },
});

// Theme colors
export const colors = {
  emerald: {
    primary: '#059669',      // Emerald green
    secondary: '#047857',    // Darker emerald
    accent: '#F59E0B',       // Soft gold
    light: '#ECFDF5',        // Light emerald
    lighter: '#F0FDF4',      // Very light emerald
    dark: '#065F46',         // Deep emerald
  },
  neutral: {
    white: '#FFFFFF',
    grayLight: '#F3F4F6',
    gray: '#E5E7EB',
    grayDark: '#6B7280',
    black: '#111827',
  },
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  }
};

// Typography
export const typography = {
  heading1: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#059669',
  },
  heading2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
  },
  heading3: {
    fontSize: 20,
    fontWeight: '600',
    color: '#059669',
  },
  body: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    color: '#6B7280',
  },
};