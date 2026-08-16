import { createContext, useState, ReactNode } from "react";

interface CartContextType {
  cartindex: number[];
  delfromcart: () => void;
  clearcart: () => void;
  addtocart: (prodindex: number) => void;
}
const CartContext = createContext<CartContextType>(
    {} as CartContextType
);

export function CartContextFunc({ children }: { children: ReactNode }) {

    const [cartindex, setCartindex] = useState<number[]>([2]);

    function addtocart(prodindex: number) {
        setCartindex((prev) => [...prev, prodindex]);
    }
    function delfromcart(){
    alert ("del cart")
  }

  function clearcart(){
    setCartindex([])
  }

    return (
        <CartContext.Provider
            value={{
                cartindex,
                addtocart,
                clearcart,
                delfromcart,
               
            }}
        >
            {children}
        </CartContext.Provider>
    );}

export default CartContext;