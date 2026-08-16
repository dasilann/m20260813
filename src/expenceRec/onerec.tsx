
import { useState }     from 'react'
import { useNavigate }  from 'react-router-dom';
import {updateoneRec}   from '../commonFunctions/dl'
import  styles          from './onerec.module.css'

interface Rec {
    recid: number
    recname: string
    recprice: number
    recdescription: string
    picpath:string
}

interface OneorecProps {
    recparm: Rec
    reckey: number
    retablelLen: number
    //handleRecChange: () => void
}

function Oneorec({ recparm ,reckey,retablelLen}: OneorecProps) {
    
    const [rec, setRec] = useState<Rec>(recparm)
    
    const handleChange = ( e: React.ChangeEvent<HTMLInputElement> ): void => {
        if (!isValidRec(e)) {
            return;
        }
    
    //const rectype = recparm.map((kod: any) => kod.val)
  
        let value  = undefined as any;
        switch (e.target.type) {
            case "checkbox":
                value = (e.target.value==="on") ? "off" : "on";
                break;
            case "date":
                value = new Date(e.target.value).toISOString().split('T')[0]
                break;
            default:
                value = e.target.value 
                break;     
        }
        
        setRec({
            ...rec,
            [e.target.name]:value // e.target.value
        })
        
    }
    
    const handleRecChange = (e: React.FocusEvent<HTMLDivElement>): void => {
        const childrenWithInput= Array.from(e.currentTarget.querySelectorAll('.rec-input'))
        let recindex = e.target.parentElement?.id?.replace('rec', '')
        let newrec = {}
         
        updateoneRec(Number(recindex), newrec )
        if (recindex === "-1") {
            recindex = retablelLen.toString()
            e.target.id = "rec"+retablelLen
        }
            updateoneRec(Number(recindex), newrec )

            const parent = e.target.parentElement ;
            const child = document.createElement("Oneorec");
            child.id= "rec"+-1;
            parent?.appendChild(child);
    }
       
    
    const isValidRec = (e: React.ChangeEvent<HTMLInputElement>): boolean => {
        const input = e.target as HTMLInputElement
        if (input.type === "date") {
            return true; // Assuming any date input is valid, you can add more specific validation if needed
        }
        if (input.value === null || input.value === undefined || input.value === "") {
           alert("description cannot be empty")
            input.style.borderColor = "red"
            return false;

        }
        return true;
    }
    
    const navigate = useNavigate();
    return (
        <>
            
            <div  style={{margin: 0, padding: 0, border: 0}} id={"rec"+reckey} onBlur={e => handleRecChange(e)}>
                <input
                    name="recid"
                    onClick= {() => navigate(`/Fullproduct/${rec.recid}`,{ state: {recparm} })} 
                    className={`${styles.rec_input} ${styles.style_as_link}`}
                    type="text"
                    value={rec.recid}
                    onChange={ e => handleChange(e)}
                />
                <input
                    name="recname"
                    className={styles.rec_input}
                    type="text"
                    value={rec.recname } 
                    onChange={ e => handleChange(e)}
                />
                <input
                        name="recdescription"
                        type="number"
                        value={rec.recdescription}
                        className={styles.rec__nput}
                        onChange={ e => handleChange(e)}
                />
                <input
                        name="recprice"
                        type="number"
                        value={rec.recprice}
                        className={styles.rec_input}
                        onChange={ e => handleChange(e)}

                />
                <input
                        name="rectype"
                        type="number"
                        value={rec.recprice}
                        className={styles.rec_input}
                        onChange={ e => handleChange(e)}

                />
                <input
                        name="picpath"
                        type="string"
                        className={styles.rec_input}
                        value={rec.picpath}
                        onChange={ e => handleChange(e)}

                />
            </div>
        </>
    )
}
export default Oneorec;