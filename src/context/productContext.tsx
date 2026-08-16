import { createContext, useState, ReactNode } from "react";

interface productInterface {
    recid           : number;
    recname         : string;
    recprice        : number;
    recdescription? : string;
    picpath?        : string;
}

interface productContextInterface {
    productarr      : productInterface[];
    delproduct      : () => void;
    addproduct      : () => void;
    newprodstat     : ()=>void;
}

const ProductContext = createContext<productContextInterface>({
    productarr: [],
    delproduct: () => {},
    addproduct: () => {},
    newprodstat: () => {},


});

export function ProductProviderFunction({ children }: { children: ReactNode }) {
    const [productarr, setProductarr] = useState<productInterface[]>([
        { recid: 1, recname: "aaa", recprice: 1000 }
    ]);

    function newprodstat(){
        setProductarr(productarr) 
    }
    function delproduct() {
        alert("del product");
    }

    function addproduct() {
        alert("add ");
    }

    return (
        <ProductContext.Provider
            value={{
                productarr,
                addproduct,
                delproduct,
                newprodstat
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export default ProductContext;




