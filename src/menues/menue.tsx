
import { useEffect } from 'react';
import GenImg from '../Genimg/GenImg';
import { useNavigate } from 'react-router-dom';
import style from './menue.module.css'
import { mygGetLocal } from '../dl/localStorage';
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import Myselect from '../commonComponents/myselect';

interface HeaderProps {
    sender?: string;
    remp?: string;
    backbutton?: boolean;
    newbutton?: boolean;
}

function MainMenu( ) {
    const navigate = useNavigate();

    function initstore(){
     //   const tostore =   mygGetLocal("productsData")
    

      
}

    const dispatch = useDispatch();
    const a = useSelector((state: RootState) => state.kods.drinks);
    
    return (
        <>    
        <Myselect data={a ? a : []}></Myselect>
        <div className={style.mainMenu}>
            <div id="my-logos">
                <GenImg
                   imgpath={new URL('../assets/whether.png', import.meta.url).href}
                    myclassName='menuimg'
                    mytitle="רשימה ובחירת  ערים"
                    sender={"menu"}
                    myonClick= {() => navigate('/List')
                    }                     
                />
                
                <GenImg
                    imgpath={new URL('../assets/ai.jpg', import.meta.url).href}
                    myclassName='menuimg'
                    mytitle="מידע ניהולי" 
                    sender={"menu"}
                    myonClick= {() => navigate('/eis')
                    }                    
                />
                
            </div>
        </div>
        </>
    );
}

export default MainMenu;
