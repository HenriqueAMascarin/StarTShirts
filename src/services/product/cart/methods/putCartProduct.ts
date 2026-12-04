import { genericStatus } from '@src/services/genericTypes';
import { getProducts } from '@src/services/product/dataProducts/methods/getProducts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiManagement } from '@src/services/apiManagement';
import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';
import { ResponseDomainDataInterface } from '@src/utils/domainLocalStorage';

type putCartProductType = { uniqueId: ProductObjectType['uniqueId']; removeFromCart?: boolean };

type changePriceType = { price: number; quantity: number };

function returnChangePrice({ price, quantity }: changePriceType) {
  const newPrice = Number(Number(price * quantity).toFixed(2));

  return newPrice;
}

function returnTotal({
  items,
}: {
  items: ResponseDomainDataInterface['cartData']['cartWithProducts'];
}) {
  let total = 0;

  items.forEach((item) => (total += item?.price));

  return total;
}

// Using id to be something like a real API
export const putCartProduct = async ({ uniqueId, removeFromCart = false }: putCartProductType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let status: genericStatus = { messageSuccess: null, methodApiName: putCartProduct.name };

  let data: ResponseDomainDataInterface['cartData'] = { total: 0, cartWithProducts: [] };

  if (loggedUserDomainResponse != null) {
    const productByIdData = await getProducts({ uniqueId });

    const productToBeInCart = productByIdData?.[0];

    let newCartProducts = loggedUserDomainResponse?.cartData?.cartWithProducts ?? [];

    const indexProductAlreadyInCart = newCartProducts?.findIndex(
      (product) => product?.uniqueId === uniqueId,
    );

    const hasProductAlreadyInCart = indexProductAlreadyInCart > -1;

    if (productToBeInCart != null) {
      if (!removeFromCart) {
        if (hasProductAlreadyInCart) {
          const itemInCart = newCartProducts?.[indexProductAlreadyInCart];

          newCartProducts[indexProductAlreadyInCart].quantity += 1;

          newCartProducts[indexProductAlreadyInCart].price = returnChangePrice({
            price: itemInCart?.quantityPrice,
            quantity: itemInCart?.quantity,
          });
        } else {
          let newCartProductData: (typeof newCartProducts)[number] = {
            ...productToBeInCart,
            quantity: 1,
            quantityPrice: productToBeInCart?.price,
            domainUserId: loggedUserDomainResponse?.userId,
          };

          newCartProductData.price = returnChangePrice({
            price: newCartProductData?.quantityPrice,
            quantity: newCartProductData?.quantity,
          });

          newCartProducts.push(newCartProductData);
        }

        status.messageSuccess = 'Product has added to cart!';
      } else if (removeFromCart && hasProductAlreadyInCart) {
        newCartProducts[indexProductAlreadyInCart].quantity -= 1;

        newCartProducts[indexProductAlreadyInCart].price = returnChangePrice({
          price: newCartProducts?.[indexProductAlreadyInCart]?.quantityPrice,
          quantity: newCartProducts?.[indexProductAlreadyInCart].quantity,
        });

        if (newCartProducts[indexProductAlreadyInCart].quantity <= 0) {
          newCartProducts = newCartProducts.filter((product) => product?.uniqueId != uniqueId);
        }

        status.messageSuccess = 'Product has removed from cart!';
      }

      try {
        data = {
          total: returnTotal({ items: newCartProducts }),
          cartWithProducts: newCartProducts,
        };

        const arrayToConvertJson: typeof loggedUserDomainResponse = {
          ...loggedUserDomainResponse,
          cartData: data,
        };

        const jsonValue = JSON.stringify(arrayToConvertJson);

        await AsyncStorage.setItem(loggedUserDomainResponse?.domainUserLocalStorageKey, jsonValue);
      } catch (error) {
        status.messageSuccess = null;

        status.errors = { cart: 'Could not manage the cart' };
      }
    } else {
      if (removeFromCart) {
        status.errors = { cart: 'Failed to remove the product from cart' };
      } else {
        status.errors = { cart: 'Could not add the product to cart' };
      }
    }
  } else {
    status.errors = { cart: 'Could not manage the cart' };
  }

  await apiManagement(status);

  return { ...status, data };
};
