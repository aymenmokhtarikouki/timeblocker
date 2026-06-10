import { ExpoConfig, ConfigContext } from 'expo/config';

/**
 * Lucent — app config.
 * OLED-aware splash (pure #000 dark base) and adaptive icon placeholders.
 * Bundle ids reserved under the `app.lucent` namespace.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Lucent',
  slug: 'lucent',
  scheme: 'lucent',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  icon: './src/assets/icon.png',
  splash: {
    image: './src/assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#000000',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    bundleIdentifier: 'app.lucent.ios',
    supportsTablet: true,
    userInterfaceStyle: 'automatic',
    infoPlist: {
      UIBackgroundModes: [],
    },
  },
  android: {
    package: 'app.lucent.android',
    userInterfaceStyle: 'automatic',
    adaptiveIcon: {
      foregroundImage: './src/assets/adaptive-icon.png',
      backgroundColor: '#000000',
    },
  },
  web: {
    bundler: 'metro',
    output: 'static',
  },
  plugins: [
    'expo-router',
    'expo-font',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#000000',
        image: './src/assets/splash.png',
        resizeMode: 'contain',
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    router: {
      origin: false,
    },
  },
});
