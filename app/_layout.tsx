import Harkstar from '@harkstar/react-native';
import { Stack, usePathname, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { analytics } from '@/analytics';
import { CartProvider } from '@/cart';
import { openDeeplink } from '@/deeplinks';
import { SessionProvider } from '@/session';
import { colors } from '@/theme';

/**
 * Importing '@harkstar/react-native' is all the set-up the library needs in JavaScript: it started
 * natively, before this ran, from the settings app.config.ts gave it, and the import connects it to
 * React Native Firebase for the push token.
 */
export default function RootLayout() {
  const router = useRouter();
  const pathname = usePathname();

  // A tapped notification's link, routed by the app. The tap that launched the app is held until
  // this handler is added, so it isn't lost while the app starts.
  useEffect(() => Harkstar.onDeeplink((url) => openDeeplink(url, (path) => router.push(path))), [router]);

  // Every screen someone sees, by its route.
  useEffect(() => analytics.screen(pathname), [pathname]);

  return (
    <SessionProvider>
      <CartProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerTintColor: colors.brand,
            headerTitleStyle: { color: colors.ink },
            contentStyle: { backgroundColor: colors.page },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="product/[id]" options={{ title: '' }} />
        </Stack>
      </CartProvider>
    </SessionProvider>
  );
}
