import 'styled-components';
import type { AppTheme } from '@/shared/config/theme';

declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}
