 
import styles from './about.module.css';
/*
<div className="aboutContainer"> 
        <a href="https://www.linkedin.com/in/ilan-denesh/" target="_blank" rel="noopener noreferrer">Linkdin ם אילן דנש</a> 
      </div>
 <div id="tel" className="rounded-image">
          02-6499877
          <img id="telimg" width="100" height="100" src="../../public/tel.jpg" alt="telimg" title="טלפון" />
        </div>
          <img id="mailimg" width="100" height="100" src="../../public/email.jpg" alt="telimg" title="אימייל" />


*/

function About() {
  const email= "das@das.co.il"
  const subject = "mail from johnbrice"
  const body =  "Very good project"
  //          <p className={styles.aboutp}>    das@das.co.il </p>

  return (
    <>
      <h1 className={styles.h1} id="h1i"> על ד.א.ס ועל המנכ"ל שלה - אילן דנש</h1>

      
      <div className={styles.aboutContainer}>
        
        <div id="moblie" className={styles.roundedImage}>
          <p className={styles.aboutp}>    0505905155 </p>
          <img id="telimg" width="100" height="100" src="../../public/cellfone.jpg" alt="ניידדד"  />
        </div>

        <div id="mail" className={styles.roundedImage}>
          <a className={styles.aboutp} href={`mailto:${email}?subject=${subject}&body=${body}`}> mail to das@das.co.il</a>
          <img id="telimg" width="100" height="100" src="../../public/email.jpg" alt="E_mail"  />
        </div>

       <div id="tel" className={styles.roundedImage}>
          <p className={styles.aboutp}>    02-6433877 </p>
          <img id="telimg" width="100" height="100" src="../../public/tel.jpg" alt="E_mail"  />
        </div>

        <div id="site" className={styles.roundedImage}>
          <a className={styles.aboutp}  href="https://das.co.il/"> das.co.il </a>
          <img id="telimg" width="100" height="100" src="../../public/atar.jpg" alt="E_mail"  />
        </div>

      </div>


      <div className={styles.aboutContainer}> 
        <div id="linkdinimg" className={styles.roundedImage}>
          <a className={styles.aboutp} href="https://www.linkedin.com/in/ilan-denesh/" target="_blank" rel="noopener noreferrer">Linkdin include photo for אילן דנש</a>
          <img width="100" height="100" src="../../public/linkdin.jpg" alt="LinkedIn" />
        </div>
     </div>
    </>
  );
}

export default About;