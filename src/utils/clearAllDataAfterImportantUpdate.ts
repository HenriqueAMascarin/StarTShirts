import AsyncStorage from '@react-native-async-storage/async-storage';
import { getVersion } from 'react-native-device-info';
import { keysLocalStorage } from '@src/utils/localStorage';

export async function clearAllDataAfterImportantUpdate() {
  const currentAppVersion = getVersion();

  let versionAppLocalStorage = await AsyncStorage.getItem(keysLocalStorage.versionAppKey);

  versionAppLocalStorage = versionAppLocalStorage ? JSON.parse(versionAppLocalStorage) : null;

  if (versionAppLocalStorage != currentAppVersion) {
    await AsyncStorage.clear();
  }

  await AsyncStorage.setItem(keysLocalStorage.versionAppKey, currentAppVersion);
}
