import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks/useThemeColors';

/**
 * P0.1 — blank themed canvas.
 *
 * Confirms the foundation boots: tokens resolve, safe areas are honored, and
 * the canvas renders correctly in Pearl light + True OLED dark. Real screens
 * (timeline, etc.) replace this once the app shell lands in P0.10.
 */
export default function Index() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-canvas items-center justify-center"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <Text
        className="text-text-primary"
        style={{
          fontSize: 28,
          fontWeight: '700',
          letterSpacing: -0.56,
        }}
      >
        Lucent
      </Text>
      <Text
        className="text-text-secondary"
        style={{ fontSize: 15, marginTop: 8, color: colors.textSecondary }}
      >
        Foundation ready
      </Text>
    </View>
  );
}
