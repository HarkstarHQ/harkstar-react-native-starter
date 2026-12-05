# Harkstar React Native starter

A small Expo shop wired up with [Harkstar](https://harkstar.com): **event analytics and push
automation in one SDK**. Browse, add to cart, sign in, check out, and every step arrives in your
Harkstar dashboard as an event. Leave a cart behind, and an abandoned-cart campaign brings you back
with a push notification that opens the cart.

Use it to see Harkstar working in five minutes, or copy the parts you need into your own app. All
of the Harkstar code is in [`src/analytics.ts`](src/analytics.ts),
[`src/notifications.ts`](src/notifications.ts), [`src/deeplinks.ts`](src/deeplinks.ts) and
[`app/_layout.tsx`](app/_layout.tsx).

| | |
|---|---|
| **Shop** | Product list and product pages: `product_viewed` |
| **Cart** | `add_to_cart`, `remove_from_cart`, `checkout_started`, `purchase` |
| **Account** | Sign in and out (`identify`, `reset`), and this install's anonymous id |
| **Notifications** | Permission asked after the first add to cart; a tapped push opens the screen its link names |

Built with Expo (SDK 58), Expo Router, TypeScript, React Native Firebase and
[`@harkstar/react-native`](https://www.npmjs.com/package/@harkstar/react-native).

## Run it

You need Node 20 or later, and Android Studio or Xcode. Harkstar uses native code, so the app runs
in a [development build](https://docs.expo.dev/develop/development-builds/introduction/), not Expo
Go.

**1. Get the code.** Click **Use this template** on GitHub, or:

```bash
git clone https://github.com/HarkstarHQ/harkstar-react-native-starter.git
cd harkstar-react-native-starter
npm install
```

**2. Add your Harkstar key.** [Sign up](https://harkstar.com) (free), create a project, and copy its
publishable key (`pk_live_…`) from **API keys**. Then:

```bash
cp .env.example .env
```

and set `HARKSTAR_API_KEY` in `.env`. Pick a bundle id for the app too, `APP_BUNDLE_ID`, such as
`com.yourname.harkstarshop`.

**3. Add Firebase.** Harkstar sends notifications through your own Firebase project. In the
[Firebase console](https://console.firebase.google.com), add an Android app and an iOS app with the
bundle id from step 2, and download their files into this folder:

- `google-services.json` (Android)
- `GoogleService-Info.plist` (iOS)

Both are ignored by git. To send pushes, add your Firebase service account in the dashboard under
**Push settings → Firebase credentials**, and for iOS, upload your APNs key to Firebase.
[Push notifications](https://harkstar.com/docs/react-native/push) has the details.

**4. Run it.**

```bash
npx expo run:android
# or
npx expo run:ios
```

**5. See your events.** Tap around the shop, then open **Events** in your Harkstar dashboard. Events
are sent in batches every few seconds; **Send queued events now**, on the Account tab, sends them at
once.

## Try the abandoned cart

1. In the app, add something to the cart and leave without checking out.
2. In the dashboard, create a segment: people who did `add_to_cart`, and did `purchase` zero times,
   in the last day.
3. Create a campaign with that segment as its audience, triggered by `add_to_cart` after a wait (a
   few minutes while you test, two hours for real). Give it the deeplink `harkstarshop://cart`, and
   tick **Also send to people who haven't signed in** so it reaches guests too.
4. Close the app and wait. The push arrives; tapping it opens the cart.
5. Check out. The campaign's results count your `purchase` as a conversion.

When the wait is over, Harkstar checks the person still matches the segment, so someone who bought
in the meantime gets nothing. See
[Push notifications and campaigns](https://harkstar.com/docs/concepts/push).

## Settings

All in `.env`, read by [`app.config.ts`](app.config.ts) when the app is built. After changing one,
rebuild the native projects: `npx expo prebuild --clean`.

| Setting | |
|---|---|
| `HARKSTAR_API_KEY` | Your project's publishable key. Required. Never a secret key (`sk_live_…`). |
| `APP_BUNDLE_ID` | The iOS bundle id and Android package name, the same as your Firebase apps'. |
| `APPLE_TEAM_ID` | Your Apple team, to run on a real iPhone. |
| `HARKSTAR_ENDPOINT` | Only if your project is not on Harkstar's cloud. |
| `HARKSTAR_DEBUG` | `1` to log what the library does. |

## Using it in your own app

- **Install:** `npx expo install @harkstar/react-native`, then add its config plugin after React
  Native Firebase's, as in [`app.config.ts`](app.config.ts).
- **Events:** call `Harkstar.track(name, properties)` where things happen. Keep the names in one
  place, like [`src/analytics.ts`](src/analytics.ts).
- **People:** `Harkstar.identify(userId, traits)` on sign-in and at every launch while signed in,
  `Harkstar.reset()` on sign-out.
- **Deeplinks:** route `Harkstar.onDeeplink` links with your router, accepting only the screens you
  expect, as [`src/deeplinks.ts`](src/deeplinks.ts) does.

The full guide: [Get started with React Native](https://harkstar.com/docs/react-native).

## Licence

MIT. Do what you like with it.
