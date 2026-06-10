import { type ReactNode } from 'react';
import { View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useToken } from '@/hooks/useToken';
import { useThemeName } from '@/context/ThemeContext';
import { EdgeSpecular, EdgeHairline } from './EdgeSpecular';

/**
 * GlassSurface — a frosted, lit glass container (§6 + §6b).
 *
 * Composes the full "expensive" glass recipe in the correct Z order:
 *   1. BlurView (frost — density tier chosen by what's behind it)
 *   2. glass-token fill tint
 *   3. edge specular highlight + 0.5px top hairline rim
 *   4. children (content)
 *
 * `tier` picks frost density: `overCanvas` (~36) vs `overColor` (~56) so glass
 * over colorful blocks blurs denser while text stays crisp.
 */
export function GlassSurface({
  children,
  tier = 'overCanvas',
  radius = '3xl',
  style,
  specularHeight,
}: {
  children?: ReactNode;
  tier?: 'overCanvas' | 'overColor' | 'scrim';
  radius?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
  style?: ViewStyle;
  specularHeight?: number;
}) {
  const t = useToken();
  const name = useThemeName();
  const borderRadius = t.radius(radius);

  return (
    <View
      style={[
        {
          borderRadius,
          overflow: 'hidden',
          borderWidth: 0.5,
          borderColor: t.color('borderSubtle'),
        },
        style,
      ]}
    >
      <BlurView
        intensity={t.blur(tier)}
        tint={name === 'dark' ? 'systemMaterialDark' : 'systemMaterial'}
        style={{ position: 'absolute', inset: 0 }}
      />
      <View style={{ position: 'absolute', inset: 0, backgroundColor: t.color('glass') }} />
      <EdgeSpecular height={specularHeight} />
      <EdgeHairline />
      {children}
    </View>
  );
}
