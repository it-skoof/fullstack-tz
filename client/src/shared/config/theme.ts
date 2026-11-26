export const theme = {
  primaryColor: '#5e72e4',
  primaryHover: '#4858bd',
  primaryText: '#344767',
  secondaryColor: '#ffffff',
  defaultText: '#1f1f1f',
  secondaryText: '#9e9e9e',
  borderColor: '#e7e9f0',
  activeBorderColor: '#d1d2d8',
  sideBarColor: '#344767',
  containerBg: '#ffffff',
  pageBg: '#f8f9fe',
  statusGreen: '#3fa136',
  statusYellow: '#d89c38',
  dangerColor: '#d43232',
  sidebarWidth: '248px',
  radius: '12px',
  shadow: '0 8px 28px rgba(31, 31, 31, 0.05)',
} as const;

export type AppTheme = typeof theme;
