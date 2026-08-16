
import { useDispatch, useSelector } from "react-redux";
import { updateoneRec }     from "../commonFunctions/dl"
//import styles from './expence.module.css'
import styles               from './list.module.css';
//import OnrecHeader          from './onrecheader';
import { setHistory }       from "../slices/histSlice";
import {setPrompt} from "../slices/aiSlice";
//import GenImg               from "../Genimg/GenImg";
import type { RootState }   from "../store/store";
import { mySetLocal } from "../dl/localStorage";
import Myselect, { type ColorOption } from "../commonComponents/myselect";
import type { SingleValue } from 'react-select';
import { fetchdata } from '../dl/fatchtostore';
import { useEffect, useState } from 'react';
import  City from "../dl/city"
interface Rec {
    recid: number
    recname: string
    recprice: number
    recdescription: string
    picpath:string
}
    let debugvar ={}
    let recindex: number | string = -1

    function eIndex(e: React.FocusEvent<HTMLElement>) {
        alert (`eIndex111 is ${e.target.parentElement?.id}`)     
        recindex = e.target.parentElement?.id?.replace('rec', '') ?? -1
        return 
    }
    const hist: Array<{ city: string | number; settime: string }> = [];

function List() {

    const [dataTomap, setDataTomap] = useState<{ drinks: any[] } | null>(null)
    const [showHistory, setShowHistory] = useState(false)

    const handleRecChange = (e: React.FocusEvent<HTMLDivElement>): void => {
        //recindex = Number(e.target.parentElement?.id?.replace('rec', '')) // the index of the record in the array
        const childrenWithInput= Array.from(e.currentTarget.querySelectorAll<HTMLInputElement>('.rec-input'))
        //let recindex = e.target.parentElement?.id?.replace('rec', '')
        let newrec = {}
        childrenWithInput.forEach(fldinp => {
            newrec={...newrec, [fldinp.name]: fldinp.value}
        })    
        updateoneRec(Number(recindex), newrec )
        
        if (recindex === "-1") {
            recindex = (dataTomap?.drinks.length ?? 0).toString()
            e.target.id = "rec"+(dataTomap?.drinks.length ?? 0)
        }
           // updateoneRec(Number(recindex), newrec )

            const parent = e.target.parentElement ;
            const child = document.createElement("Oneorec");
            child.id= "rec"+-1;
            parent?.appendChild(child);
    }

    async function handleChange(choice: SingleValue<ColorOption> | null) {
        const chosenValue = choice?.kod ?? '';
        const whetherurl = `http://api.weatherapi.com/v1/current.json?key=2cc20836bdeb475cb83140706261308&q=${encodeURIComponent(String(chosenValue))}`;
        //const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${choiseforurl}`;
         setDataTomap ( await fetchdata(whetherurl) );
        debugger
         //dispatch(hist({ city: chosenValue ,settime: new Date().toISOString() }));
         History({ city: chosenValue ,settime: new Date().toISOString() });
        dispatch(setPrompt(
            { dataTomap: chosenValue ,settime: new Date().toISOString() }));
        };

    const dispatch = useDispatch();
    const a = useSelector((state: RootState) => state.kods.drinks);
    
    
    /*
    const dataTomap = Array.isArray(datafromstore) ? datafromstore : [];
    const follow = Array.isArray(datafromstore?.follow) ? datafromstore.follow : [];
    let dataTomap = Array.isArray(datafromstore?.coindata) ? datafromstore.coindata : [];
    const searchstr =  datafromstore.search.toLowerCase()
    if (searchstr) {
        dataTomap = dataTomap.filter((rec) => {
            return rec.name.toLowerCase().includes(searchstr) || rec.symbol.toLowerCase().includes(searchstr);
        });
    }
    */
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
    //console.log('datafromstore is not an array:', follow);
   // const undefinedrec: Rec = {recid: 0, recname: "" ,recprice:0, recdescription:"", picpath:""} 
   // const retablelLen = dataTomap.length
    function myalert(message: string) {
        alert(message);
    }

    function saveallBatch(nameoflocal: string) {
        
        //    mySetLocal(nameoflocal, {coindata: dataTomap, kods: kods})
        }

    function savedebug() {
               mySetLocal("expence", a)
    }
    
    function bluredebug(e: React.FocusEvent<HTMLDivElement>) {
        const target = e.target as HTMLElement;
        const parent = target.parentElement;
        const inputs = parent ? Array.from(parent.querySelectorAll<HTMLInputElement>('input')) : [];
        const rertval: string[][]  = [];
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



   // if (!Array.isArray(dataTomap)) {
    //    return <div>Loading...</div>;
    //}
    function History(histobj: any = {}) {
        //const history = useSelector((state: RootState) => state.hist.history);
        //alert('history records ' + JSON.stringify(history));
        // Here you can implement your logic to display the history records
        hist.push(histobj);
    }

    
    function Recomend(recindex: number) {
        alert('recomend records ' + recindex);
        // Here you can implement your recommendation logic based on the records
    }
    const dataforselect = City.result.records.map((city) => 
        ({ kod: city.city_name_en, label: city.city_name_he }));
    
    return (
        <>
           <Myselect
           onChange={(e) => handleChange(e)} 
           data={dataforselect} 
           >
            </Myselect>
            

            <div className={styles.mapWithFooter}>
                
                {dataTomap ? (
                    
                    <div>
                    <h1>{dataTomap.location.name + "-" + dataTomap.location.country}</h1>
                    <p> Temp {dataTomap.current.temp_c}</p>
                    <p> Wind{dataTomap.current.wind_kph}</p>
                    <p> text{dataTomap.current.condition.text}</p>
                   <img src={dataTomap.current.condition.icon} alt="weather icon"></img>
                   
                   </div> 
                
                ) 
                
                : (
                    <h1>loading</h1>
                )}
   
                </div>

                <div className={styles.stickyfooter}>
                    <button onClick={() => setShowHistory((visible) => !visible)}>הסטוריה</button>
                    

                    <button onClick={(e) => {
                        Recomend(Number(recindex));
                    }}>המלצה</button>
                </div>
               
                <div id="history-container" style={{ display: showHistory ? 'block' : 'none' }} className={styles.historyContainer}>
                {hist.map((h, index) => (
                        <div key={index}>
                            <p>City: {h.city}</p>
                            <p>Set Time: {h.settime}</p>
                        </div>
                    ))}
            </div>
        </>
    )
}

export default List