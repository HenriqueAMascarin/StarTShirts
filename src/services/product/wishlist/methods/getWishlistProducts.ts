import { returnLoggedUserDomain } from '@src/services/user/domain/methods/returnLoggedUserDomain';

type getWishlistProductsType = { uniqueId?: string };

export const getWishlistProducts = async ({ uniqueId }: getWishlistProductsType) => {
  const loggedUserDomainResponse = await returnLoggedUserDomain();

  let wishlistProductsData = loggedUserDomainResponse?.wishlistData ?? [];

  if (uniqueId) {
    wishlistProductsData = wishlistProductsData?.filter((product) => product?.uniqueId == uniqueId);
  }

  return wishlistProductsData;
};
