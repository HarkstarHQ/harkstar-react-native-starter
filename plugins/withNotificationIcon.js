// Android shows a notification's small icon as a white silhouette, so an app icon there turns into a
// grey square. This writes a white icon (Harkstar's star, as a vector, so one file fits every screen
// density) and an accent colour into the Android project, as the two resources React Native
// Firebase's plugin points notifications at: @drawable/notification_icon and
// @color/notification_icon_color. Swap the star for your own silhouette.
const fs = require('fs');
const path = require('path');
const { AndroidConfig, withAndroidColors, withDangerousMod } = require('expo/config-plugins');

const ICON = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp" android:height="24dp" android:viewportWidth="64" android:viewportHeight="64">
  <path android:fillColor="#FFFFFFFF" android:strokeColor="#FFFFFFFF" android:strokeWidth="4.65"
      android:strokeLineJoin="round"
      android:pathData="M28.7,13.69L36.51,25.7L50.82,24.96L41.8,36.1L46.93,49.48L33.55,44.35L22.41,53.37L23.16,39.05L11.14,31.24L24.98,27.53Z" />
</vector>
`;

module.exports = function withNotificationIcon(config, { color }) {
  config = withDangerousMod(config, [
    'android',
    async (mod) => {
      const dir = path.join(mod.modRequest.platformProjectRoot, 'app/src/main/res/drawable');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'notification_icon.xml'), ICON);
      return mod;
    },
  ]);
  return withAndroidColors(config, (mod) => {
    mod.modResults = AndroidConfig.Colors.assignColorValue(mod.modResults, {
      name: 'notification_icon_color',
      value: color,
    });
    return mod;
  });
};
