import { userResponseObjectType } from '@src/services/user/types/genericTypes';
import { domainKey, ResponseDomainDataInterface } from '@src/services/user/domain/utils/domainLocalStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { keysLocalStorage } from '@src/utils/localStorage';

export async function returnLoggedUserDomain() {
  const loggedUserIdJSON = await AsyncStorage.getItem(keysLocalStorage.loggedUserKey);

  const loggedUserData: userResponseObjectType | null =
    loggedUserIdJSON != null ? JSON.parse(loggedUserIdJSON) : null;

  let domainData: ResponseDomainDataInterface | null = null;

  if (loggedUserData != null) {
    const userDomainKey = domainKey({ userId: loggedUserData?.id });

    const responseDomainJSON = await AsyncStorage.getItem(userDomainKey);

    domainData = responseDomainJSON != null ? JSON.parse(responseDomainJSON) : null;
  }

  return domainData;
}
