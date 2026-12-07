// Android has none of the iOS system colour names (`label`, `secondaryLabel`, …)
// that PlatformColor is called with across the app, and react-native-svg throws
// when it can't resolve one, which crashed the app on launch. On Android, answer
// PlatformColor with the same fallbacks `iosColor()` already uses.
import { Platform } from 'react-native';
import { ANDROID_FALLBACKS } from './config/colors';

if (Platform.OS === 'android') {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require('react-native/Libraries/StyleSheet/PlatformColorValueTypes');
  mod.PlatformColor = (...args: unknown[]) => {
    for (const arg of args) {
      if (typeof arg === 'string' && ANDROID_FALLBACKS[arg]) return ANDROID_FALLBACKS[arg];
      if (arg && typeof arg === 'object' && typeof (arg as { fallback?: unknown }).fallback === 'string') {
        return (arg as { fallback: string }).fallback;
      }
    }
    return '#000000';
  };
}
