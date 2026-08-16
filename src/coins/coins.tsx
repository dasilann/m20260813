
import { useDispatch, useSelector } from "react-redux";
import { updateoneRec }     from "../commonFunctions/dl"
import Oneorec              from './onerec'
//import styles from './expence.module.css'
import styles               from './coins.module.css';
import OnrecHeader          from './onrecheader';
import {DelRec,
        UpdateRec,
        SetData,
        UpdateAllRec }      from "../slices/coinSlice";

import GenImg               from "../Genimg/GenImg";
import type { RootState }   from "../store/store";
import { mySetLocal } from "../dl/localStorage";
import Myselect from "../commonComponents/myselect";
interface Rec {
    recid: number
    recname: string
    recprice: number
    recdescription: string
    picpath:string
}
    let debugvar ={}
    let recindex = -1

    function eIndex(e) {
        alert (`eIndex111 is ${e.target.parentElement?.id}`)     
        recindex = e.target.parentElement?.id?.replace('rec', '')
        return 
    }
 //const [selectedOption, setSelectedOption] = useState<SingleValue<ColorOption> | null>(null);

  const handleChange = (choice: SingleValue<ColorOption> | null) => {
    setSelectedOption(choice);
  };


    const handleRecChange = (e: React.FocusEvent<HTMLDivElement>): void => {
        //recindex = Number(e.target.parentElement?.id?.replace('rec', '')) // the index of the record in the array
        const childrenWithInput= Array.from(e.currentTarget.querySelectorAll('.rec-input'))
        //let recindex = e.target.parentElement?.id?.replace('rec', '')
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

function Coins() {
    let datafromstore = useSelector((state: RootState) => state.coinsdata);
    //const dataTomap = Array.isArray(datafromstore) ? datafromstore : [];
    const follow = Array.isArray(datafromstore?.follow) ? datafromstore.follow : [];
    let dataTomap = Array.isArray(datafromstore?.coindata) ? datafromstore.coindata : [];
    const searchstr =  datafromstore.search.toLowerCase()
    if (searchstr) {
        dataTomap = dataTomap.filter((rec) => {
            return rec.name.toLowerCase().includes(searchstr) || rec.symbol.toLowerCase().includes(searchstr);
        });
    }

    //follow.forEach((id) => {
    //    dataTomap[id]["follow"] = id;
    //});
    //console.log (dataTomap)
    /*
    dataTomap.sort((a, b) => {
        if (a.follow && !b.follow) {
            return -1; // a comes before b
        }
        if (!a.follow && b.follow) {
            return 1; // b comes before a
        }
        return 0; // no change in order
    });
    */
    console.log('datafromstore is not an array:', follow);
   // const undefinedrec: Rec = {recid: 0, recname: "" ,recprice:0, recdescription:"", picpath:""} 
   // const retablelLen = dataTomap.length
    function myalert(message: string) {
        alert(message);
    }

    function saveallBatch(nameoflocal: string) {
        
        //    mySetLocal(nameoflocal, {coindata: dataTomap, kods: kods})
        }

    function savedebug() {
               mySetLocal("expence", datafromstore)
    }
    
    function bluredebug(e: React.FocusEvent<HTMLDivElement>) {
        const target = e.target as HTMLElement;
        const parent = target.parentElement;
        const inputs = Array.from(parent.querySelectorAll<HTMLInputElement>('input'))
        const rertval  = [[]];
        inputs.forEach(input => {
            rertval.push([ input.name, input.value ]);
        });
        return rertval;
    }
    

    function saveall() {
        const records: Rec[] = []
        const recordElements = document.querySelectorAll<HTMLDivElement>('div[id^="rec"]')

        recordElements.forEach(recordEl => {
            const record: Rec = {
                recid: 0,
                recname: '',
                recprice: 0,
                recdescription: '',
                picpath: '',
            }

            const inputs = Array.from(recordEl.querySelectorAll<HTMLInputElement>('input'))
            inputs.forEach(input => {
                const name = input.name
                const value = input.value
                switch (name) {
                    case 'recid':
                        record.recid = Number(value)
                        break
                    case 'recprice':
                        record.recprice = Number(value)
                        break
                    case 'recdescription':
                        record.recdescription = value
                        break
                    case 'recname':
                        record.recname = value
                        break
                    case 'picpath':
                        record.picpath = value
                        break
                    default:
                        ;
                }
            })

            records.push(record)
        })

        console.log('saveall records', records)
        return records
    }


    const dispatch = useDispatch();

    if (!Array.isArray(dataTomap)) {
        return <div>Loading...</div>;
    }

    function Recomend(recindex: number) {
        alert('recomend records ' + recindex);
        // Here you can implement your recommendation logic based on the records
    }

    return (
        <>
           <Myselect onChange={handleChange} data={dataFromDl.kods} />
                {selectedOption ? <div>Selected: {selectedOption.label}</div> : null}
           
            <OnrecHeader></OnrecHeader>

            <div className={styles.mapWithFooter}>
                <div 
                    className={styles.fromMap} 
                    onBlur={(e) =>  dispatch(UpdateRec({recindex: recindex, newrec: bluredebug(e)}))}
                    onFocus={e =>   eIndex(e)}
                >
                    {dataTomap.map((currrec, index) => (
                        <Oneorec
                        // rectypes={kods}
                          key={index} 
                          reckey={index}
                          recparm={currrec} 
                        />
                    ))}
                </div>

                <div className={styles.stickyfooter}>
                    <button onClick={(e) => {
                        Recomend({recindex});
                    }}>המלצה</button>

                    
                
                </div>
            </div>
        </>
    )
}

export default Coins