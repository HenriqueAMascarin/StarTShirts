import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';

export const getPurchases = async () => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  const cartProductsData = loggedUserDomainResponse?.purchasesData ?? [];

  return cartProductsData;
};
