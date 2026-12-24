import { CartProductsType } from '@src/services/product/cart/types/genericTypes';
import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { PurchasesType } from '@src/services/product/purchases/types/genericTypes';
import { userResponseObjectType } from '@src/services/user/types/genericTypes';

type UserIdType = { userId: userResponseObjectType['id'] };

export type DomainUserIdType = {
  domainUserId: userResponseObjectType['id'];
};

// example: domain/23
export function domainKey({ userId }: UserIdType) {
  return `domain/${userId}`;
}

interface WishlistProductInterface extends ProductObjectType, DomainUserIdType {}

export interface ResponseDomainDataInterface extends UserIdType {
  domainUserLocalStorageKey: ReturnType<typeof domainKey>;
  wishlistData: WishlistProductInterface[];
  cartData: CartProductsType;
  purchasesData: PurchasesType;
}
