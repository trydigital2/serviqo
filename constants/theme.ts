export const Brand = {
  name: 'SERVIQO',
  tagline: 'Local Services. Trusted Professionals.',
  city: 'Moga, Punjab',
  demoLabel: 'Sample Demo Data',
  demoNotice:
    'All professionals, ratings, bookings, and earnings shown are sample demo data for local preview only.',
};

export const Colors = {
  primary: '#5146E5',
  primaryDark: '#4338CA',
  primaryLight: '#EEF2FF',
  secondary: '#3B82F6',
  secondaryLight: '#EFF6FF',
  success: '#16A34A',
  successLight: '#DCFCE7',
  warning: '#D97706',
  warningLight: '#FEF3C7',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  info: '#0284C7',
  infoLight: '#E0F2FE',
  accentPurple: '#7C3AED',

  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    card: '#FFFFFF',
    border: '#E2E8F0',
    borderSubtle: '#F1F5F9',
    text: '#172033',
    textSecondary: '#475569',
    textMuted: '#64748B',
    textInverse: '#FFFFFF',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
    inputBg: '#F1F5F9',
    chipBg: '#EEF2FF',
    overlay: 'rgba(15, 23, 42, 0.5)',
    skeleton: '#E2E8F0',
  },

  dark: {
    background: '#0B1120',
    surface: '#111827',
    surfaceElevated: '#1E293B',
    card: '#151E31',
    border: '#26334D',
    borderSubtle: '#1E293B',
    text: '#F1F5F9',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    textInverse: '#0F172A',
    tabBar: '#111827',
    tabBarBorder: '#1E293B',
    inputBg: '#1E293B',
    chipBg: '#1E293B',
    overlay: 'rgba(2, 6, 23, 0.72)',
    skeleton: '#1E293B',
  },
};

export type ThemeColors = typeof Colors.light;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  lg: {
    shadowColor: '#5146E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
};
