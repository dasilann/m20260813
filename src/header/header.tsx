
import style            from './header.module.css'
import GenImg           from '../Genimg/GenImg';
import { useNavigate }  from 'react-router-dom';
import Hamburger        from './hamburger';

interface HeaderProps {
    sender?: string;
    remp?: string;
    backbutton?: boolean;
    newbutton?: boolean;
}

function MyHeader( ) {
    const navigate = useNavigate();
    const mytitle={"txt":"אודותנו","mystyle":"{'fontsize:10'}"}

    return (
        <header className={style.HeaderClass}>
            <div className={style.hamburgerWrap}>
                <Hamburger />
            </div>

            <div className={style.headerContent}>
                <GenImg
                imgpath={new URL('../../public/hadgama.png', import.meta.url).href}
                myclassName={style.hadgamaimg}
                sender={"header"} 
                myonClick= {() => navigate('/customer')}                    
                />

                <div id="my-logos">
                    <GenImg
                        imgpath={new URL('../../public/A.png', import.meta.url).href}
                        //myclassName={styles.aboutimg}
                        myclassName={style.aboutimg}
                        mytitle={mytitle}
                       sender={"header"} 
                       myonClick= {() => navigate('/about')
                        }                    
                    />

                    <p className='pheader' onClick={() => navigate('/pdf')}>מזג העיר</p>

                    <GenImg
                        imgpath={new URL('../../public/HADGAMA.jpg', import.meta.url).href}
                        myclassName= {style.customerim}
                        mytitle="אתם - הלקוחות שלנו" 
                        sender={"header"}
                        myonClick= {() => navigate('/customer')
                        }                    
                    />
                    
                </div>
            </div>
        </header>
    );
}

export default MyHeader;
