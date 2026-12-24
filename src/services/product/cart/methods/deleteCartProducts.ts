import { genericStatus } from '@src/services/genericTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiManagement } from '@src/services/apiManagement';
import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';
import { ResponseDomainDataInterface } from '@src/services/user/domain/utils/domainLocalStorage';
import { getCartProducts } from '@src/services/product/cart/methods/getCartProducts';

type deleteCartProductsType = { arrayUniqueIds: ProductObjectType['uniqueId'][] };

function returnTotal({
  items,
}: {
  items: ResponseDomainDataInterface['cartData']['cartWithProducts'];
}) {
  let total = 0;

  items.forEach((item) => (total += item?.price));

  return total;
}

export const deleteCartProducts = async ({ arrayUniqueIds }: deleteCartProductsType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let status: genericStatus = { messageSuccess: null, methodApiName: deleteCartProducts.name };

  let data: ResponseDomainDataInterface['cartData'] = { total: 0, cartWithProducts: [] };

  if (loggedUserDomainResponse != null) {
    const productsDataById = await getCartProducts({ arrayUniqueIds });

    let currentCartProducts = loggedUserDomainResponse?.cartData?.cartWithProducts ?? [];

    if (productsDataById.cartWithProducts.length >= arrayUniqueIds.length) {
      try {
        const newCartWithoutProducts = currentCartProducts.filter((product) =>
          arrayUniqueIds.every((uniqueId) => uniqueId != product.uniqueId),
        );

        data = {
          total: returnTotal({ items: newCartWithoutProducts }),
          cartWithProducts: newCartWithoutProducts,
        };

        const arrayToConvertJson: typeof loggedUserDomainResponse = {
          ...loggedUserDomainResponse,
          cartData: data,
        };

        const jsonValue = JSON.stringify(arrayToConvertJson);

        await AsyncStorage.setItem(loggedUserDomainResponse?.domainUserLocalStorageKey, jsonValue);

        status.messageSuccess =
          productsDataById.cartWithProducts.length > 1
            ? 'Products have been removed from cart!'
            : 'Product has removed from cart!';
      } catch (error) {
        status.errors = { cart: 'Could not remove items from cart' };
      }
    } else {
      status.errors = { cart: 'Could not remove items from cart' };
    }
  } else {
    status.errors = { cart: 'Could not remove items from cart' };
  }

  await apiManagement(status);

  return { ...status, data };
};
