import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';

export const getCartProducts = async () => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  const cartProductsData = loggedUserDomainResponse?.cartData ?? [];

  return cartProductsData;
};
