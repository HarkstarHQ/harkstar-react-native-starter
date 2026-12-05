import { getMessaging, requestPermission } from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from 'react-native';

let asked = false;

/**
 * Asks once per launch for permission to show notifications. Harkstar reports the device's push
 * token on its own, through React Native Firebase; this only asks the person.
 *
 * Ask when a notification is worth something to them (here, after the first thing goes in the
 * cart), not at the first launch, when most people say no.
 */
export async function askToNotify(): Promise<void> {
  if (asked) return;
  asked = true;
  try {
    if (Platform.OS === 'android') {
      // Android 13 and later ask at run time; before that, notifications are on.
      if (Platform.Version >= 33) {
        await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
      }
    } else {
      await requestPermission(getMessaging());
    }
  } catch (error) {
    console.warn('Could not ask for notification permission', error);
  }
}
