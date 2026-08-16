
import './Genimg.css';
import type { CSSProperties } from 'react';

interface HomeProps {
    sender?: string;
    imgpath: string;
    mytitle?: object;
    myheight?: number;
    mywidth?: number;
    myalt?: string;
    myonClick?: () => void;
    myclassName?: string;
    style?: string;
}

function GenImg({ sender,  imgpath, myonClick, myclassName, myalt, style }: HomeProps) {
    let effectiveImgPath = imgpath;
    let effectiveOnClick = myonClick;
    //let {txt,mystyle}=mytitle
    let txt = ""
    if (sender === 'app') {
        effectiveImgPath = '/exitApp.png';
        effectiveOnClick = () => { window.close(); };
    }

    //const realTitle = txt ?? '';
    const realClassName = myclassName ?? 'genimg';
    const realAlt = myalt ? myalt : '';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
            <img
                className={realClassName}
                id="userslogo"
                src={effectiveImgPath}
                alt={realAlt}
                onClick={effectiveOnClick}
                
            />
        </div>
    );
}
export default GenImg;