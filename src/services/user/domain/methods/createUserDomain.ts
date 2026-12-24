import { userResponseObjectType } from '@src/services/user/types/genericTypes';
import {
  domainKey,
  ResponseDomainDataInterface,
} from '@src/services/user/domain/utils/domainLocalStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function createUserDomain(userId: userResponseObjectType['id']) {
  const newDomainKey = domainKey({ userId });

  const initialData: ResponseDomainDataInterface = {
    userId,
    wishlistData: [],
    cartData: { total: 0, cartWithProducts: [] },
    domainUserLocalStorageKey: newDomainKey,
    purchasesData: [],
  };

  const initialDataJson = JSON.stringify(initialData);

  await AsyncStorage.setItem(newDomainKey, initialDataJson);
}
