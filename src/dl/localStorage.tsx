
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { setKods } from "../slices/kodsSlice";
import { useDispatch } from "react-redux";
import { data } from "./expences";


function mySetLocal (dataName:string, Val){
   localStorage.setItem(dataName, JSON.stringify(Val))
} 

function mygGetLocal (dataname:string) {
    let localdata = localStorage.getItem(dataname);
    
    if (!localdata) {
      mySetLocal(dataname, data)
      localdata = data
    }


    
    
    return JSON.parse(localdata);
}


    

export {mySetLocal,mygGetLocal}