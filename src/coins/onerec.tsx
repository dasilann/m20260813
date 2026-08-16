import { useEffect, useState }     from 'react'
import { useNavigate }  from 'react-router-dom';
import styles           from './onerec.module.css'
import { useDispatch,
        useSelector }   from "react-redux";
import { updateoneRec } from "../commonFunctions/dl"
import { setFollow }    from "../slices/coinSlice";

interface Rec {
    id: string
    name: string
    symbol:number
    price_change_24h: number
    image: string
    high_24h : number
}
//for git
interface OneorecProps {
    recparm: Rec
    reckey: number
    retablelLen: number
    //handleRecChange: () => void
}

function Oneorec({ recparm ,reckey,retablelLen}: OneorecProps) {
    const [rec, setRec] = useState<Rec>(recparm)
     const [selectedOption, setSelectedOption] = useState<SingleValue<ColorOption> | null>(null);
     const dispatch = useDispatch();

    const tooltipText = [
        `Symbol: ${rec.symbol}`,
        `price_change_24h: ${rec.price_change_24h}`,
        `24h High: ${rec.high_24h}`,
        `Id: ${rec.id}`,
    ].join('\n') ;
       
    const typeOptions =[
        {value: 1,label :"software"},
        {value:2,label:"furnitures"}
    ]
    
   
    const handleChange = ( e: React.ChangeEvent<HTMLInputElement> ): void => {
        if (!isValidRec(e)) {
            return;
        }
    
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
    function handleDoubleClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void {
        dispatch (setFollow({ id: e.target.id?.replace('rec', ''), rec })) 
    }
    function handleGotFocus(e: React.FocusEvent<HTMLDivElement>): void {
        alert ("got focus")
    }

    
    function handleMouseOver(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void {
        e.currentTarget.style.backgroundColor = 'lightblue'
        Array.from(e.currentTarget.getElementsByClassName("hidden")).forEach((el) => {
            const element = el as HTMLElement;
            element.style.visibility = 'visible';
            element.style.display = 'inline';
        });
    }
    function handleMouseOut(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void {
        e.currentTarget.style.backgroundColor = backgroundColor
        Array.from(e.currentTarget.getElementsByClassName("hidden")).forEach((el) => {
            const element = el as HTMLElement;
            element.style.visibility = 'hidden';
            element.style.display = 'none';
        });
    }

    function  handleRecChange  (e)  {
        
        const childrenWithInput= e.target.parentElement.querySelectorAll('.input-rec')
        
        let recindex = e.target.parentElement?.id?.replace('rec', '') // the index of the record in the array
        let newrec = {}
        
        //childrenWithInput.forEach(fldinp => {
        //    newrec={...newrec, [fldinp.recname]: fldinp.recvalue}
        //})    

        updateoneRec(Number(recindex), newrec )
        if (recindex === "-1") {
            //recindex = retablelLen.toString()
            e.target.id = "rec"+retablelLen.toString()
        }
            //updateoneRec(Number(recindex), newrec )
            
            
            const parent = e.target.parentElement.parentElement ;
            const child = document.createElement("Oneorec");
            child.id= "rec"+-1;
            parent.appendChild(child);
    }
       
    
    const isValidRec = (e: React.ChangeEvent<HTMLInputElement>): boolean => {
        return true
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


    const customStyles: StylesConfig<ColorOption, false> = {
      option: (defaultStyles, state) => ({
        ...defaultStyles,
        color: state.isSelected ? '#f3f6f2' : '#fff',
        backgroundColor: state.isSelected ? '#a0a0a0' : '#212529',
        borderRadius: '6px',
        padding: '6px 8px',
        textAlign: 'right',
      }),
    
      control: (defaultStyles) => ({
        ...defaultStyles,
        backgroundColor: '#c9d4df',
        padding: '0 8px',
        margin: 0,
        border: 'none',
        boxShadow: 'none',
        width: '150px',
        minHeight: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        textAlign: 'right',
      }),
    
      valueContainer: (defaultStyles) => ({
        ...defaultStyles,
        padding: '0',
        height: '100%',
        justifyContent: 'flex-end',
        textAlign: 'right',
      }),
    
      indicatorsContainer: (defaultStyles) => ({
        ...defaultStyles,
        height: '100%',
        alignItems: 'right',
      }),
    
      indicatorSeparator: () => ({
        display: 'none',
      }),
    
      dropdownIndicator: (defaultStyles) => ({
        ...defaultStyles,
        padding: '0 6px',
        color: '#333',
        alignItems: 'center',
      }),
    
      singleValue: (defaultStyles) => ({
        ...defaultStyles,
        color: '#fff',
        textAlign: 'right',
      }),
    };
    
    const follow = useSelector((state: RootState) => state.coinsdata.follow);
    
    let backgroundColor = 'gray';
    if(  reckey % 2 === 0)  backgroundColor = 'rgb(214, 214, 195)';
   
    if(  follow.indexOf(reckey) !== -1)  backgroundColor = 'green';
    
    return (
        <>
            <div className={styles.recRow} 
                id={"rec"+reckey}
                title={tooltipText}
                style={{ backgroundColor: backgroundColor }}
                onBlur={e => handleRecChange(e)}
                onDoubleClick={e => handleDoubleClick(e)}
                onFocus={e => handleGotFocus(e)}
                onMouseOver={e => handleMouseOver(e)}
                onMouseOut={e => handleMouseOut(e)}
                onClick={e => handleClick(e)}
                >

                    
                <p
                    id="id"
                    //onClick= {() => navigate(`/Fullproduct/${rec.recid}`,{ state: {recparm} })} 
                    //className={`${styles.rec_input} ${styles.style_as_link}`}
                    className={styles.rec_input}
                    //type="text"
                    //value={rec.id}
                    //onChange={ e => handleChange(e)}
                />
                    {rec.id}
                <p
                    id="symbol"
                    className={styles.rec_input}
                   // type="text"
                   // value={rec.symbol} 
                    //onChange={ e => handleChange(e)}

                />{rec.symbol} 
                
                <p
                    id="name"
                    className={styles.rec_input }

                />
                <p
                    id="high_24h"
                    className={`${styles.rec_input} ${styles.hidden}`}
                />  {rec.high_24h}

                <img
                        id="image"
                    className={`${styles.rec_input} ${styles.rec_img}`}
                        src={rec.image}
                        alt={rec.name}
                />

            </div>
        </>
    )
}
export default Oneorec;