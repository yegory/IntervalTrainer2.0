export const colors = {
  bg: '#0A0B2A',
  darkBlue: '#032B96',
  blue: '#035096',
  darkViolet: '#4B006A',
  violet: '#8E0ABA',
  brightViolet: '#F400F3',
  teal: '#037596',
  surface: '#121438',
  surfaceLight: '#1A1D4A',
  text: '#FFFFFF',
  textSecondary: '#8E8E9A',
  border: '#2A2D5A',
} as const;

export const darkTheme = {
  ...colors,
  background: colors.bg,
} as const;
