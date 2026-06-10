import { View, type ViewStyle, type LayoutChangeEvent } from 'react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useToken } from '@/hooks/useToken';

/**
 * Inner glow (§6b) — a soft inward luminance (NOT a flat fill) on active/live
 * elements: brightest at center, falling to the edge. Renders a large, blurred,
 * centered radial-style gradient behind content at low opacity.
 *
 * This is the static token-driven layer. The animated "breath" of the glow
 * (opacity loop) is composed on top via the motion system in P0.3.
 */
export function InnerGlow({
  active = false,
  style,
}: {
  /** Live/active elements glow brighter than resting ones. */
  active?: boolean;
  style?: ViewStyle;
}) {
  const t = useToken();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const { color, opacityResting, opacityActive } = t.material.innerGlow;
  const opacity = active ? opacityActive : opacityResting;

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ w: width, h: height });
  };

  // Approximate a radial falloff with an expo-linear-gradient running from a
  // bright center outward. A circular glow blob, scaled larger than the host,
  // gives the bright-core → transparent feel without a Skia dependency here.
  const blob = Math.max(size.w, size.h) * 1.4;

  return (
    <View pointerEvents="none" onLayout={onLayout} style={[{ position: 'absolute', inset: 0, overflow: 'hidden' }, style]}>
      {size.w > 0 ? (
        <LinearGradient
          colors={[color, 'transparent']}
          start={{ x: 0.5, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={{
            position: 'absolute',
            width: blob,
            height: blob,
            borderRadius: blob / 2,
            left: (size.w - blob) / 2,
            top: (size.h - blob) / 2,
            opacity,
          }}
        />
      ) : null}
    </View>
  );
}
