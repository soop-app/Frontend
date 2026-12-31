import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// 기기의 보안 저장소. 웹에는 SecureStore가 없어서 localStorage를 씀 (웹은 개발 확인용)
const web = Platform.OS === 'web';

export const storage = {
  get: (key: string) => (web ? (globalThis.localStorage?.getItem(key) ?? null) : SecureStore.getItem(key)),
  set: (key: string, value: string) =>
    web ? globalThis.localStorage?.setItem(key, value) : SecureStore.setItem(key, value),
  remove: (key: string) => {
    if (web) globalThis.localStorage?.removeItem(key);
    else SecureStore.deleteItemAsync(key).catch(() => {});
  },
};
