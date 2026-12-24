import { CartProductObjectInterface } from '@src/services/product/cart/types/genericTypes';

export interface PurchaseInterface extends CartProductObjectInterface {
  purchaseDate: Date;
  purchaseId: string;
}

export type PurchasesType = PurchaseInterface[];
