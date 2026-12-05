import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Your settings come from `.env` (copy `.env.example`), which Expo reads when it builds:
 *
 *   HARKSTAR_API_KEY   your project's publishable key, pk_live_… (required)
 *   APP_BUNDLE_ID      the bundle id / package name your Firebase apps are registered with
 *   APPLE_TEAM_ID      to sign for a real iPhone (the Simulator doesn't need it)
 *   HARKSTAR_ENDPOINT  only if your project lives somewhere other than Harkstar's cloud
 *   HARKSTAR_DEBUG     1 to log what the library does
 *
 * Harkstar's library starts natively, before JavaScript runs, so its settings go into the native
 * projects through its config plugin (the last entry under `plugins`). Change one, then rebuild:
 * `npx expo prebuild --clean`.
 */
const env = process.env;
const bundleId = env.APP_BUNDLE_ID || 'com.example.harkstarshop';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Harkstar Shop',
  slug: 'harkstar-shop',
  version: '1.0.0',
  orientation: 'portrait',
  // Deeplinks look like harkstarshop://cart. A campaign's link opens the screen it names.
  scheme: 'harkstarshop',
  ios: {
    bundleIdentifier: bundleId,
    appleTeamId: env.APPLE_TEAM_ID || undefined,
    googleServicesFile: './GoogleService-Info.plist',
  },
  android: {
    package: bundleId,
    googleServicesFile: './google-services.json',
  },
  plugins: [
    'expo-router',
    // Harkstar sends notifications through your own Firebase project, with React Native Firebase.
    '@react-native-firebase/app',
    [
      '@react-native-firebase/messaging',
      // Android's small icon and accent colour for every notification, Harkstar's included. The
      // resources themselves come from ./plugins/withNotificationIcon.
      { android: { notificationIcon: '@drawable/notification_icon', notificationColor: '#b45309' } },
    ],
    ['./plugins/withNotificationIcon', { color: '#b45309' }],
    // React Native Firebase needs iOS frameworks.
    ['expo-build-properties', { ios: { useFrameworks: 'dynamic' } }],
    [
      '@harkstar/react-native',
      {
        apiKey: env.HARKSTAR_API_KEY,
        ...(env.HARKSTAR_ENDPOINT ? { endpoint: env.HARKSTAR_ENDPOINT } : {}),
        debug: env.HARKSTAR_DEBUG === '1',
      },
    ],
  ],
});
