import { StyleSheet } from 'react-native';

export const COLORS = {
  bg: '#0B0F19',
  cardBg: 'rgba(255, 255, 255, 0.03)',
  cardBorder: 'rgba(255, 255, 255, 0.08)',
  text: '#FFFFFF',
  textSecondary: '#9CA3AF',
  primary: '#6366F1', // indigo
  primaryGradientStart: '#6366F1',
  primaryGradientEnd: '#8B5CF6', // purple
  emerald: '#10B981',
  emeraldBg: 'rgba(16, 185, 129, 0.1)',
  rose: '#EF4444',
  roseBg: 'rgba(239, 68, 68, 0.1)',
  cyan: '#06B6D4',
  cyanBg: 'rgba(6, 182, 212, 0.1)',
  indigoBg: 'rgba(99, 102, 241, 0.1)',
  inputBg: 'rgba(0, 0, 0, 0.3)',
};

export const COMMON_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  glassCard: {
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
