import { ProductObjectType } from '@src/services/product/dataProducts/types/genericTypes';
import { DomainUserIdType } from '@src/services/user/domain/utils/domainLocalStorage';

export interface CartProductObjectInterface extends ProductObjectType, DomainUserIdType {
  quantity: number;
  quantityPrice: number;
}

export type CartProductsType = { total: number; cartWithProducts: CartProductObjectInterface[] };
