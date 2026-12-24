import { genericStatus } from '@src/services/genericTypes';
import { getProducts } from '@src/services/product/dataProducts/methods/getProducts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiManagement } from '@src/services/apiManagement';
import { ResponseDomainDataInterface } from '@src/services/user/domain/utils/domainLocalStorage';
import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';

type putWishlistProductType = { uniqueId: string; removeFromWishlist?: boolean };

export const putWishlistProduct = async ({
  uniqueId,
  removeFromWishlist = false,
}: putWishlistProductType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let status: genericStatus = { messageSuccess: null, methodApiName: putWishlistProduct.name };

  let data: ResponseDomainDataInterface['wishlistData'] = [];

  if (loggedUserDomainResponse != null) {
    const productByIdData = await getProducts({ uniqueId });

    const productWishlist = productByIdData?.[0];

    const wishlistProducts = loggedUserDomainResponse?.wishlistData;

    if (productWishlist != null) {
      if (!removeFromWishlist) {
        const newWishlistProductData: (typeof wishlistProducts)[number] = {
          ...productWishlist,
          domainUserId: loggedUserDomainResponse?.userId,
        };

        const newArrayWishlistProducts = [...wishlistProducts, newWishlistProductData];

        data = newArrayWishlistProducts;

        status.messageSuccess = 'Product has added to wishlist!';
      } else if (removeFromWishlist) {
        const arrayWithoutProduct = wishlistProducts?.filter(
          (item) => item?.uniqueId != productWishlist?.uniqueId,
        );

        data = arrayWithoutProduct;

        status.messageSuccess = 'Product has removed from wishlist!';
      }

      try {
        const arrayToConvertJson: typeof loggedUserDomainResponse = {
          ...loggedUserDomainResponse,
          wishlistData: data,
        };

        const jsonValue = JSON.stringify(arrayToConvertJson);

        await AsyncStorage.setItem(loggedUserDomainResponse?.domainUserLocalStorageKey, jsonValue);
      } catch (error) {
        status.messageSuccess = null;

        status.errors = { wishlist: 'Could not manage the wishlist' };
      }
    } else {
      if (removeFromWishlist) {
        status.errors = { wishlist: 'Failed to remove the product from wishlist' };
      } else {
        status.errors = { wishlist: 'Could not add the product to wishlist' };
      }
    }
  } else {
    status.errors = { wishlist: 'Could not manage the wishlist' };
  }

  await apiManagement(status);

  return { ...status, data: data };
};
