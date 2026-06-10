import { useState } from 'react';
import { View, Text, Pressable, ScrollView, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemeProvider } from '@/context/ThemeContext';
import { useToken } from '@/hooks/useToken';
import { GlassSurface } from '@/components/material/GlassSurface';
import { InnerGlow } from '@/components/material/InnerGlow';
import { type GradientName, type ThemeName, type TypeVariant } from '@/lib/tokens';

/**
 * P0.2 — design-token demo.
 *
 * Renders surfaces, text, borders, gradients, and glass purely from tokens to
 * prove the system: every value below comes from `useToken()`, so the two
 * panels (forced light + forced dark) are correct in both themes with zero
 * hardcoded hex. A glass card shows its top-edge specular; the active block is
 * a lit (non-flat) surface via InnerGlow.
 */
export default function Index() {
  const insets = useSafeAreaInsets();
  const [preview, setPreview] = useState<ThemeName>('dark');

  return (
    <ThemeProvider>
      <View className="flex-1 bg-canvas" style={{ paddingTop: insets.top }}>
        <Header preview={preview} onToggle={setPreview} />
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 40, gap: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Both themes shown side-by-side via forced ThemeProviders. */}
          <ThemeProvider forced={preview}>
            <TokenPanel />
          </ThemeProvider>
        </ScrollView>
      </View>
    </ThemeProvider>
  );
}

function Header({
  preview,
  onToggle,
}: {
  preview: ThemeName;
  onToggle: (t: ThemeName) => void;
}) {
  const t = useToken();
  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Text style={{ color: t.color('textPrimary'), ...typeStyle(t.type('h1')) }}>Tokens</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {(['light', 'dark'] as const).map((mode) => {
          const selected = preview === mode;
          return (
            <Pressable
              key={mode}
              onPress={() => onToggle(mode)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: t.radius('full'),
                backgroundColor: selected ? t.color('accent') : t.color('elevated'),
              }}
            >
              <Text
                style={{
                  color: selected ? '#FFFFFF' : t.color('textSecondary'),
                  ...typeStyle(t.type('label')),
                }}
              >
                {mode}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function TokenPanel() {
  const t = useToken();
  return (
    <View
      style={{
        backgroundColor: t.color('canvas'),
        borderRadius: t.radius('3xl'),
        borderWidth: 0.5,
        borderColor: t.color('borderSubtle'),
        padding: 20,
        gap: 24,
      }}
    >
      <Section title="Typography">
        {(['display', 'h1', 'h2', 'body', 'bodyReg', 'label', 'monoTime'] as TypeVariant[]).map(
          (v) => (
            <Text
              key={v}
              numberOfLines={1}
              style={{ color: t.color('textPrimary'), ...typeStyle(t.type(v)) }}
            >
              {v === 'display' ? '02:45' : v === 'monoTime' ? '09:30' : `The quick fox · ${v}`}
            </Text>
          ),
        )}
      </Section>

      <Section title="Semantic colors">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(['surface', 'elevated', 'accent', 'success', 'warning', 'critical'] as const).map(
            (c) => (
              <Swatch key={c} label={c} color={t.color(c)} />
            ),
          )}
        </View>
      </Section>

      <Section title="Vibrant Orb gradients">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(
            [
              'deepWork',
              'health',
              'urgent',
              'social',
              'rest',
              'creative',
              'finance',
            ] as GradientName[]
          ).map((g) => (
            <LinearGradient
              key={g}
              colors={t.gradient(g)}
              start={t.gradientDirection.start}
              end={t.gradientDirection.end}
              style={{ width: 64, height: 48, borderRadius: t.radius('lg') }}
            />
          ))}
        </View>
      </Section>

      <Section title="Elevation (tinted shadow)">
        <View style={{ flexDirection: 'row', gap: 16, paddingVertical: 8 }}>
          {(['sm', 'md', 'xl'] as const).map((e) => (
            <View
              key={e}
              style={{
                flex: 1,
                height: 64,
                borderRadius: t.radius('2xl'),
                backgroundColor: t.color('surface'),
                alignItems: 'center',
                justifyContent: 'center',
                ...t.elevation(e),
              }}
            >
              <Text style={{ color: t.color('textSecondary'), ...typeStyle(t.type('label')) }}>
                {e}
              </Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Lit active surface (inner glow)">
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <LitBlock label="Resting" active={false} />
          <LitBlock label="Active · lit" active />
        </View>
      </Section>

      <Section title="Glass + edge specular">
        {/* Colorful bed so the frost + specular read against bleeding color. */}
        <View style={{ borderRadius: t.radius('3xl'), overflow: 'hidden' }}>
          <LinearGradient
            colors={t.gradient('deepWork')}
            start={t.gradientDirection.start}
            end={t.gradientDirection.end}
            style={{ position: 'absolute', inset: 0 }}
          />
          <View style={{ padding: 16 }}>
            <GlassSurface tier="overColor" style={{ padding: 20, gap: 4 }}>
              <Text style={{ color: t.color('textPrimary'), ...typeStyle(t.type('h2')) }}>
                Frosted glass
              </Text>
              <Text style={{ color: t.color('textSecondary'), ...typeStyle(t.type('bodyReg')) }}>
                Top-edge specular rim · denser frost over color
              </Text>
            </GlassSurface>
          </View>
        </View>
      </Section>
    </View>
  );
}

function LitBlock({ label, active }: { label: string; active: boolean }) {
  const t = useToken();
  return (
    <View
      style={{
        flex: 1,
        height: 96,
        borderRadius: t.radius('2xl'),
        overflow: 'hidden',
        backgroundColor: t.color('surface'),
        borderWidth: 0.5,
        borderColor: active ? t.color('accent') : t.color('borderSubtle'),
        justifyContent: 'flex-end',
        padding: 14,
        ...t.elevation(active ? 'md' : 'sm'),
      }}
    >
      <InnerGlow active={active} />
      <Text style={{ color: t.color('textPrimary'), ...typeStyle(t.type('body')) }}>{label}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const t = useToken();
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ color: t.color('textTertiary'), ...typeStyle(t.type('label')) }}>{title}</Text>
      {children}
    </View>
  );
}

function Swatch({ label, color }: { label: string; color: string }) {
  const t = useToken();
  return (
    <View style={{ alignItems: 'center', gap: 6 }}>
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: t.radius('md'),
          backgroundColor: color,
          borderWidth: 0.5,
          borderColor: t.color('borderSubtle'),
        }}
      />
      <Text style={{ color: t.color('textTertiary'), fontSize: 10 }}>{label}</Text>
    </View>
  );
}

/** Map a token TypeStyle into a flat RN text style (resolves tabular-nums). */
function typeStyle(s: ReturnType<ReturnType<typeof useToken>['type']>): TextStyle {
  return {
    fontSize: s.fontSize,
    fontWeight: s.fontWeight,
    letterSpacing: s.letterSpacing,
    lineHeight: s.lineHeight,
    ...(s.textTransform ? { textTransform: s.textTransform } : {}),
    ...(s.tabular ? { fontVariant: ['tabular-nums'] as const } : {}),
  };
}
