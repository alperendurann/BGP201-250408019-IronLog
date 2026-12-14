export interface ColorPalette {
  readonly background: string;
  readonly surface: string;
  readonly card: string;
  readonly cardElevated: string;
  readonly primary: string;
  readonly primarySoft: string;
  readonly secondary: string;
  readonly accent: string;
  readonly accentSoft: string;
  readonly text: string;
  readonly textSecondary: string;
  readonly textMuted: string;
  readonly border: string;
  readonly success: string;
  readonly warning: string;
  readonly error: string;
  readonly errorSoft: string;
  readonly overlay: string;
}

export interface FontSizes {
  readonly xs: number;
  readonly sm: number;
  readonly md: number;
  readonly lg: number;
  readonly xl: number;
  readonly xxl: number;
  readonly title: number;
}

export interface Spacing {
  readonly xs: number;
  readonly sm: number;
  readonly md: number;
  readonly lg: number;
  readonly xl: number;
  readonly xxl: number;
}

export interface BorderRadius {
  readonly xs: number;
  readonly sm: number;
  readonly md: number;
  readonly lg: number;
  readonly xl: number;
  readonly pill: number;
  readonly avatar: number;
}

export const COLORS: ColorPalette = {
  background: '#0D0D0F',
  surface: '#16161A',
  card: '#1E1E24',
  cardElevated: '#26262E',
  primary: '#FF5722',
  primarySoft: '#331B14',
  secondary: '#FF8A50',
  accent: '#00E676',
  accentSoft: '#0F2E20',
  text: '#FFFFFF',
  textSecondary: '#A0A0AB',
  textMuted: '#6E6E7A',
  border: '#2A2A32',
  success: '#00E676',
  warning: '#FFB300',
  error: '#FF5252',
  errorSoft: '#331518',
  overlay: 'rgba(0, 0, 0, 0.72)',
};

export const FONT_SIZES: FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  title: 36,
};

export const SPACING: Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS: BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 18,
  avatar: 36,
};
