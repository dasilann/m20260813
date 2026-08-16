import { useContext } from 'react';
import CartContent from '../context/cartConext.tsx';

function Cartsign() {
    const { cartindex, clearcart } = useContext(CartContent);

    

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <img
                src="../public/cart.png"
                alt="cart"
                style={{ display: 'block' }}
                onClick={clearcart}
            />
            <p style={{
                position: 'absolute',
                top: '30%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                margin: 0,
                color: 'red',
                fontWeight: 'bold',
                textAlign: 'center'
            }}>
                {cartindex.length}
            </p>
        </div>
    );
}

export default Cartsign