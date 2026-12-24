import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';
import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { CartProductsType } from '@src/services/product/cart/types/genericTypes';

type GetCartProductsType = { arrayUniqueIds?: ProductObjectType['uniqueId'][] };

interface ReturnFilteredProductsByUniqueIdType extends GetCartProductsType {
  cartProductsData: CartProductsType['cartWithProducts'];
}

function returnFilteredProductsByUniqueId({
  arrayUniqueIds,
  cartProductsData,
}: ReturnFilteredProductsByUniqueIdType): CartProductsType {
  const newProducts = cartProductsData.filter((product) =>
    arrayUniqueIds?.some((uniqueId) => uniqueId == product.uniqueId),
  );

  const newTotal = newProducts?.reduce(
    (accumulator, currentValue) => accumulator + currentValue.price,
    0,
  );

  return { total: newTotal, cartWithProducts: newProducts };
}

export const getCartProducts = async ({ arrayUniqueIds }: GetCartProductsType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let cartProductsData = loggedUserDomainResponse?.cartData ?? { total: 0, cartWithProducts: [] };

  if (arrayUniqueIds) {
    cartProductsData = returnFilteredProductsByUniqueId({
      arrayUniqueIds,
      cartProductsData: cartProductsData?.cartWithProducts,
    });
  }

  return cartProductsData;
};
