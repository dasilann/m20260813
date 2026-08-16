 
import GenImg from '../Genimg/GenImg';
import styles from './footer.module.css';
//import "./footer.css"
interface FooterProps {
    sender?: string;
    remp?: string;
    backbutton?: boolean;
    newbutton?: boolean;
}


const homeprops = {
    imgpath: "/home.jpg",
    onClick: () => alert('Homeeeee clicked!')
};

function MyFooter({ sender ,remp, newbutton }: FooterProps) {
   // const navigate = useNavigate();
    return (
        <footer className={styles.FooterClass}>
            <p className={styles.remp}> {remp} </p>
            <div className={styles.footer_content}>
                <GenImg
                    myclassName={styles.footer_home}
                    imgpath={'../../public/home.jpg'}
                    //myonClick={navigate(-1)}
                    sender={sender}
                />
                {newbutton && <button className="footer-button" type="button">New</button>}
            </div>
        </footer>
    );
}



export default MyFooter;

