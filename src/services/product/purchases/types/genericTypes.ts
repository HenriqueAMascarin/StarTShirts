import { CartProductObjectInterface } from '@src/services/product/cart/types/genericTypes';

export interface PurchaseInterface extends CartProductObjectInterface {
  purchaseDate: string;
  purchaseId: string;

  /**
   * - 1 - canceled<br>
   * - 2 - error<br>
   * - 3 - pending<br>
   * - 4 - completed
   */
  status: '1' | '2' | '3' | '4';
}

export type PurchasesType = PurchaseInterface[];
