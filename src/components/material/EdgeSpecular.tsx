import { View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useToken } from '@/hooks/useToken';

/**
 * Edge specular (§6b) — a 1px inner highlight along a glass surface's top edge,
 * fading down ~20%. Real glass catches light at its rim. Pin this absolutely at
 * the top inside edge of a glass container, above the BlurView, below content.
 */
export function EdgeSpecular({
  height = 24,
  style,
}: {
  /** How far the highlight fades down from the top edge. */
  height?: number;
  style?: ViewStyle;
}) {
  const t = useToken();
  const { color, fadeTo } = t.material.edgeSpecular;
  return (
    <LinearGradient
      pointerEvents="none"
      colors={[color, fadeTo]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[
        {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height,
        },
        style,
      ]}
    />
  );
}

/**
 * The crisp 0.5px top hairline that reads as the literal glass rim. Use beneath
 * content but above the blur. Color is the active edge-specular tone at full strength.
 */
export function EdgeHairline({ style }: { style?: ViewStyle }) {
  const t = useToken();
  return (
    <View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: t.material.edgeSpecular.color,
        },
        style,
      ]}
    />
  );
}
