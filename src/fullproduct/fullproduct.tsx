

import { useState, Link} from 'react'
import { useNavigate, useParams}  from 'react-router-dom';

import { useContext } from 'react';

import { updateoneRec }     from "../commonFunctions/dl.tsx"
import GenImg               from '../Genimg/GenImg';
import MyFooter             from '../footer/footer';
import MyHeader             from '../header/header';
import X                    from '../x/x.tsx'; 
import { productContext } from '../context/context';

interface Rec {
    recid: string
    recname: string
    recprice: number
    recdescription: string
}

function Fullproduct() {
    
    const products = useContext(productContext);
    const { id } = useParams()

    const fullrec = products.find((product) => product.recid === Number(id))
    const [rec, setRec] = useState<Rec>(fullrec)
    
    const handleChange = ( e: React.ChangeEvent<HTMLInputElement> ): void => {
        //if (!isValidRec(e)) {
        //    return;
        //}
    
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
        childrenWithInput.forEach(fldinp => {
            newrec={...newrec, [fldinp.name]: fldinp.value}
        })    

         updateoneRec(Number(recindex), newrec )
        if (recindex === "-1") {
            recindex = retablelLen.toString()
            e.target.id = "rec"+retablelLen
        }
            updateoneRec(Number(recindex), newrec )

            const parent = e.target.parentElement ;
            const child = document.createElement("Oneorec");
            child.id= "rec"+-1;
            parent.appendChild(child);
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
            
            <MyHeader></MyHeader>
            
            <div  style={{margin: 0, padding: 0, border: 0}} id={"rec"+fullrec.recid} onBlur={e => handleRecChange(e)}>
                <X></X>
                <GenImg 
                    imgpath={new URL(`../../public/${fullrec.picpath}.png`, import.meta.url).href}
                    myclassName='menuimg'
                    mytitle="כך נראה המוצר- להמחשה בלבד"
                    //sender={"menu"}
                    myonClick= {() => navigate('/products')} 
                >                   
               </GenImg>
               
               
            </div>
            <MyFooter></MyFooter>
            
            
                
               
        </>
    )
}
export default Fullproduct;