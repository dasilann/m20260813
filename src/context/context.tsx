import { createContext } from "react";

export interface ProductType {
  recid: number;
  recname: string;
  recprice: number;
  recdescription?: string;
  picpath?: string;
}

export interface CartContextType {
  cartindex: number[];
  delfromcart: () => void;
  clearcart: () => void;
}


export const cart = createContext<CartContextType>({
  cartindex: [],
  delfromcart: () => {},
  clearcart: () => {},
});
