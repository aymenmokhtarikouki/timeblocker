# 04 · React Native Code Rules (Code Law)

This file is **loaded for every prompt**. Every line of code written for Lucent must
obey these rules. Web React patterns are **forbidden**. When in doubt: React Native first,
Expo second, platform-native third.

---

## 1. Core primitives — always RN, never web

| Web (❌ BANNED) | React Native (✅ USE) |
|---|---|
| `<div>` | `<View>` |
| `<span>`, `<p>`, `<h1>`…`<h6>` | `<Text>` (styled by variant) |
| `<button>` | `<Pressable>` (never `<TouchableOpacity>`) |
| `<input>` | `<TextInput>` |
| `<img>` | `<Image>` from `expo-image` |
| `<a>` | `<Link>` from `expo-router` or `Pressable` |
| `<ul>` / `<ol>` | `<FlatList>` or `<SectionList>` |
| `<ScrollView>` (web) | `<ScrollView>` from `react-native` |
| `onClick` | `onPress` |
| `onChange` | `onChangeText` (TextInput) |
| `className="..."` | NativeWind `className` **or** `StyleSheet.create` |
| `style={{ display: 'flex' }}` | default in RN (flex is default) |

---

## 2. Styling — NativeWind + StyleSheet

**NativeWind** (Tailwind syntax) is the primary styling method.

```tsx
// ✅ Correct — NativeWind
<View className="flex-1 bg-canvas px-5 pt-safe">
  <Text className="text-primary font-bold text-2xl tracking-tight">Today</Text>
</View>

// ✅ Correct — StyleSheet for dynamic/complex styles
const styles = StyleSheet.create({
  block: { borderRadius: 24, overflow: 'hidden' },
  stripe: (color: string) => ({ width: 4, backgroundColor: color }),
});

// ❌ BANNED — inline arbitrary CSS properties that don't exist in RN
style={{ backdropFilter: 'blur(20px)' }}   // not supported
style={{ boxShadow: '0 4px 12px ...' }}    // not supported
style={{ display: 'grid' }}                // not supported
```

**RN-specific style properties to know:**
- Shadows: `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius` (iOS) + `elevation` (Android)
- No `overflow: hidden` on Android without `elevation` — use `View` wrappers with `borderRadius`
- `fontVariant: ['tabular-nums']` for time strings (not CSS `font-variant-numeric`)
- `letterSpacing` in RN is in px, not em — convert: `-0.02em` at 28px → `-0.56`
- `lineHeight` is an absolute pixel value, not a ratio

---

## 3. Blur / glass — expo-blur, not CSS backdrop-filter

```tsx
// ✅ Correct
import { BlurView } from 'expo-blur';

<BlurView intensity={40} tint={isDark ? 'dark' : 'light'} style={styles.sheet}>
  {children}
</BlurView>

// ❌ BANNED
<View style={{ backdropFilter: 'blur(40px)' }} />
```

Tint values: `'light'` | `'dark'` | `'default'` | `'systemMaterial'` (iOS only)
Use `tint="systemMaterialDark"` for OLED sheets.

---

## 4. Gradients — expo-linear-gradient, not CSS

```tsx
// ✅ Correct
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#4F46E5', '#9333EA']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.orb}
/>

// ❌ BANNED
<View style={{ background: 'linear-gradient(135deg, #4F46E5, #9333EA)' }} />
```

---

## 5. Animations — Reanimated 3 only, never framer-motion

```tsx
// ✅ Correct — Reanimated 3
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming
} from 'react-native-reanimated';

const scale = useSharedValue(1);
const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

// Spring presets (match 01_DESIGN_SYSTEM.md §8)
withSpring(0, { stiffness: 300, damping: 30 })   // springSmooth
withSpring(0, { stiffness: 500, damping: 25 })   // springSnappy
withSpring(0, { stiffness: 400, damping: 20 })   // springBouncy
withSpring(0, { stiffness: 700, damping: 40, mass: 0.6 }) // springDrag

// ❌ BANNED — framer-motion does not work in React Native
import { motion } from 'framer-motion';
<motion.div animate={{ scale: 0.97 }} />
```

**Animated press pattern (The Lift — every tappable):**
```tsx
const scale = useSharedValue(1);
const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
const handlePressIn = () => { scale.value = withSpring(0.97, springs.snappy); };
const handlePressOut = () => { scale.value = withSpring(1, springs.snappy); };
<Animated.View style={style}>
  <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress}>
    {children}
  </Pressable>
</Animated.View>
```

### 5b. Signature motion patterns (implement the Feel Law — `05_SIGNATURE_MOTION.md`)

**Cascade — staggered list/grid mount** (Reanimated Layout Animations, not manual state):
```tsx
import Animated, { FadeInDown } from 'react-native-reanimated';
// In a FlashList/map, offset each item by index*40ms (clamp the cumulative delay):
<Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 40).springify().damping(20)}>
  {item}
</Animated.View>
```

**Dissolve + neighbor reflow — delete a row** (`Layout` makes siblings flow up):
```tsx
import Animated, { FadeOut, LinearTransition } from 'react-native-reanimated';
<Animated.View layout={LinearTransition.springify()} exiting={FadeOut.duration(180)}>
  {row}
</Animated.View>
```

**Velocity hand-off — The Settle on drag release** (continuous, not animation-from-rest):
```tsx
const drag = Gesture.Pan()
  .onUpdate((e) => { translateY.value = e.translationY; })       // 1:1, no spring DURING drag
  .onEnd((e) => {
    translateY.value = withSpring(snapTarget, { ...springs.drag, velocity: e.velocityY });
  });
```

**Parallax — scroll-linked depth** (background moves slower than foreground):
```tsx
import Animated, { useAnimatedScrollHandler, useAnimatedStyle, interpolate } from 'react-native-reanimated';
const scrollY = useSharedValue(0);
const onScroll = useAnimatedScrollHandler((e) => { scrollY.value = e.contentOffset.y; });
const bgStyle = useAnimatedStyle(() => ({ transform: [{ translateY: scrollY.value * 0.4 }] }));
// <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16}> ... </Animated.ScrollView>
```

**Ambient breath/pulse — looping idle motion** (freeze under Reduce Motion):
```tsx
import { withRepeat, withTiming, Easing, useReducedMotion } from 'react-native-reanimated';
const glow = useSharedValue(0.5);
const reduced = useReducedMotion();
useEffect(() => {
  if (reduced) { glow.value = 0.8; return; }                     // freeze to a beautiful still frame
  glow.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }), -1, true);
}, [reduced]);
```

**All eight spring presets** come from `src/lib/motion.ts` (`springs.smooth/snappy/bouncy/drag/gentle/micro/wobble/lazy`).
Never inline raw `{ stiffness, damping }` in a component — import the preset. See `05_SIGNATURE_MOTION.md §1`.

---

## 6. Gestures — react-native-gesture-handler

```tsx
// ✅ Correct
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const drag = Gesture.Pan()
  .onUpdate((e) => { translateY.value = e.translationY; })
  .onEnd(() => { translateY.value = withSpring(0); });

<GestureDetector gesture={drag}>
  <Animated.View style={animatedStyle}>{children}</Animated.View>
</GestureDetector>

// ❌ BANNED — PanResponder is legacy, do not use
// ❌ BANNED — HTML drag events (onDragStart etc.)
```

Always wrap the root in `<GestureHandlerRootView style={{ flex: 1 }}>`.

---

## 7. Navigation — Expo Router (file-based)

```tsx
// ✅ Navigation
import { router } from 'expo-router';
router.push('/analytics');
router.push({ pathname: '/today', params: { date: '2026-06-10', block: blockId } });

// ✅ Links
import { Link } from 'expo-router';
<Link href="/settings/tags" asChild>
  <Pressable>...</Pressable>
</Link>

// ✅ Reading params
import { useLocalSearchParams } from 'expo-router';
const { date, block } = useLocalSearchParams<{ date: string; block: string }>();

// ❌ BANNED — react-router, useNavigate from web
```

---

## 8. Safe areas & keyboard

```tsx
// ✅ Safe areas
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const insets = useSafeAreaInsets();
<View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }} />

// Or via NativeWind
<View className="pt-safe pb-safe" />

// ✅ Keyboard avoiding
import { KeyboardAvoidingView } from 'react-native';
<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
  {children}
</KeyboardAvoidingView>
```

---

## 9. Platform-specific patterns

```tsx
import { Platform } from 'react-native';

// ✅ Platform-specific values
const shadowStyle = Platform.select({
  ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
         shadowOpacity: 0.05, shadowRadius: 20 },
  android: { elevation: 8 },
});

// ✅ Platform-specific components
const MyComponent = Platform.OS === 'ios' ? IOSVariant : AndroidVariant;
```

---

## 10. Storage — MMKV + SQLite, never localStorage/IndexedDB

```tsx
// ✅ MMKV (settings, small data — synchronous, blazing fast)
import { MMKV } from 'react-native-mmkv';
const storage = new MMKV();
storage.set('theme', 'dark');
const theme = storage.getString('theme');

// ✅ SQLite (blocks, tags, templates — large datasets)
import * as SQLite from 'expo-sqlite';
const db = await SQLite.openDatabaseAsync('lucent.db');

// ❌ BANNED
localStorage.setItem(...)   // web only
indexedDB.open(...)         // web only
AsyncStorage                // too slow, deprecated
```

---

## 11. Haptics — expo-haptics

```tsx
import * as Haptics from 'expo-haptics';

// Patterns matching HapticPattern in 02_DATA_MODEL.md
const hapticMap = {
  click: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  double: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  long: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  soft: () => Haptics.selectionAsync(),
};
```

Always gate with `settings.hapticsEnabled` check.

---

## 12. Notifications — expo-notifications

```tsx
import * as Notifications from 'expo-notifications';

// Schedule
await Notifications.scheduleNotificationAsync({
  content: { title: block.title, body: 'Starting now', sound: 'chime.wav' },
  trigger: { date: new Date(block.start) },
});

// Cancel
await Notifications.cancelScheduledNotificationAsync(identifier);
```

---

## 13. Icons — lucide-react-native (not lucide-react)

```tsx
// ✅ Correct
import { Timer, Tag, Settings } from 'lucide-react-native';
<Timer size={20} strokeWidth={1.5} color={colors.textSecondary} />

// ❌ BANNED — lucide-react is web only
import { Timer } from 'lucide-react';
```

---

## 14. Images — expo-image (not react-native Image)

```tsx
import { Image } from 'expo-image';
<Image source={require('@/assets/logo.png')} style={{ width: 48, height: 48 }}
  contentFit="contain" transition={200} />
```

---

## 15. Performance rules

- Every list of blocks/tags uses `FlatList` or `FlashList` (never `.map()` in a ScrollView for long lists).
- Heavy computation (recurrence expansion, analytics) runs in a `Worklet` or `InteractionManager.runAfterInteractions`.
- `React.memo` + `useCallback` on every list item component.
- `useDerivedValue` + `useAnimatedStyle` for animation that reads shared values — **never** call Reanimated values inside the JS component body without `useAnimatedStyle`.
- Avoid `useEffect` for derived state — derive inline or use Zustand selectors.

---

## 16. Banned web-only APIs (instant fail)

```
window.*         document.*       navigator.clipboard    fetch (use axios / expo-modules)
CSS modules      styled-components (web)    emotion       @mui/*
react-spring     framer-motion    popmotion
localStorage     sessionStorage   IndexedDB    cookies
position: fixed  display: grid    backdrop-filter (raw CSS)
boxShadow (CSS)  background (CSS shorthand)  border (CSS shorthand)
vh / vw units    calc()           z-index (use StyleSheet.absoluteFillObject patterns)
```

---

## 17. File & component naming

- Components: `PascalCase.tsx` in `src/components/ui/` or `src/features/<feature>/components/`
- Hooks: `camelCase.ts` starting with `use` in `src/hooks/` or feature folder
- Expo Router screens: `lowercase-kebab.tsx` inside `src/app/`
- Store slices: `camelCase.ts` in `src/lib/store/`
- Types: all in `src/types/index.ts` or feature `types.ts` — import with `import type`

---

## Quick reference: web → RN cheat sheet

| What you want | How to do it in RN |
|---|---|
| Full-screen container | `<View style={{ flex: 1 }}>` |
| Center content | `<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>` |
| Absolute overlay | `<View style={StyleSheet.absoluteFill}>` |
| Overflow hidden | `<View style={{ overflow: 'hidden', borderRadius: 24 }}>` |
| Blur panel | `<BlurView intensity={40} tint="dark">` |
| Gradient | `<LinearGradient colors={[...]} start/end>` |
| Press animation | `Pressable` + `Animated.View` + Reanimated `withSpring` |
| Scroll list | `FlatList` with `keyExtractor` + `renderItem` |
| Bottom sheet | custom `Sheet` component (P1.5) with Reanimated slide-up |
| Toast | custom `Toast` (P1.10) at absolute top with z-index |
| Tab bar | Expo Router `(tabs)/_layout.tsx` |
| Transparent modal | Expo Router `+not-found` or `Modal` from RN |
| Fonts | `expo-font` + `useFonts` or `Font.loadAsync` |
