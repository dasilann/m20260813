import style            from './hamburger.module.css'
import GenImg           from '../Genimg/GenImg';
import { useNavigate }  from 'react-router-dom';
    
 
function Hamburger() {
    const navigate = useNavigate();

    const hamburgerclick = () => {
        const menuvisible = document.getElementById('my-hamburger-menu');

        if (menuvisible) {
            menuvisible.classList.toggle(style.hamburgerMenuOpen);
        }
    };

    return (
        <div className={style.hamburger}>
            <GenImg
                imgpath={new URL('../../public/hamburger.png', import.meta.url).href}
                myclassName={style.hamburgerImg}
                sender={'header'}
                myonClick={() => hamburgerclick()}
            />

            <div id="my-hamburger-menu" className={style.hamburgerMenu}>
                <ol>
                    <li onClick={() =>  navigate('/Coins')}>coins list</li>
                    <li  onClick={() => navigate('/eis')} >AI recommendations</li>
                </ol>
            </div>
        </div>
    );
}

export default Hamburger;