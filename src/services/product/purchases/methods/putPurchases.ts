import { genericStatus } from '@src/services/genericTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiManagement } from '@src/services/apiManagement';
import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';
import { ResponseDomainDataInterface } from '@src/services/user/domain/utils/domainLocalStorage';
import { getCartProducts } from '@src/services/product/cart/methods/getCartProducts';
import { deleteCartProducts } from '@src/services/product/cart/methods/deleteCartProducts';
import { PurchaseInterface } from '../types/genericTypes';

type putCartProductType = {
  arrayUniqueIds: ProductObjectType['uniqueId'][];
};

export const putPurchases = async ({ arrayUniqueIds }: putCartProductType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let status: genericStatus = { messageSuccess: null, methodApiName: putPurchases.name };

  let data: ResponseDomainDataInterface['purchasesData'] = [];

  if (loggedUserDomainResponse != null) {
    const productsDataById = await getCartProducts({ arrayUniqueIds });

    let currentPurchaseProducts = loggedUserDomainResponse?.purchasesData ?? [];

    if (productsDataById.cartWithProducts.length >= arrayUniqueIds.length) {
      try {
        const newPurchaseProducts = productsDataById.cartWithProducts.map((product, index) => {
          const newData: PurchaseInterface = {
            ...product,
            purchaseId: (currentPurchaseProducts.length + index + 1).toString(),
            purchaseDate: new Date().toString(),
            status: '4',
          };

          return newData;
        });

        data = [...currentPurchaseProducts, ...newPurchaseProducts];

        const arrayToConvertJson: typeof loggedUserDomainResponse = {
          ...loggedUserDomainResponse,
          purchasesData: data,
        };

        const jsonValue = JSON.stringify(arrayToConvertJson);

        await AsyncStorage.setItem(loggedUserDomainResponse?.domainUserLocalStorageKey, jsonValue);

        const productsIdArrayToDelete = newPurchaseProducts.map((product) => product?.uniqueId);

        await deleteCartProducts({
          arrayUniqueIds: productsIdArrayToDelete,
        });

        status.messageSuccess = 'All items will be delivered';
      } catch (error) {
        status.errors = { cart: 'Could not manage the purchases' };
      }
    } else {
      status.errors = { cart: 'Could not manage the purchases' };
    }
  } else {
    status.errors = { cart: 'Could not manage the purchases' };
  }

  // The status is showing in some modals, dont need that right now
  // await apiManagement(status);

  return { ...status, data };
};
