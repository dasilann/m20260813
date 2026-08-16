

import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { setKods } from "../slices/kodsSlice";
import { useDispatch } from "react-redux";

import { mygGetLocal,mySetLocal } from "./localStorage";

const data = {expdata:[
  {
    recid: 111,
    recname: "בטיחושב,,,,,,,,,ת",
    recprice: 15000,
    recdescription: "תוכנה לניהול בטיחות בעבודה",
    rectype :0,
    recdate:"2026-01-01" ,
    picpath:"p1"

  },
  {
    recid: 112,
    recname: "לומד.א.ס",
    recprice: 5000,
    rectype :0,
    recdescription: " לומדות לבטיחות בעבודה",
    recdate:"2026-02-01" ,
    picpath:"p2"
  },

  {
    recid: 113,
    recname: "msdasd",
    recprice: 5000,
    rectype :0,
    recdescription: "חומרים מסוכנים",
    recdate:"2026-03-01" ,
    picpath:"p3",
  },

  {recid: 114,
    recname: "chair",
    recprice: 5400,
    rectype :1,
    recdescription: " כסאות",
    recdate:"2026-04-01" ,
    picpath:"p4",
  }
  

],
kods:[{kod:0, val:"software"},
  {"kod":1,"val":"furniture"}]

};

let localdata = mygGetLocal("expence")
if (!localdata) {
  mySetLocal("expence", data)
  localdata = data
}

export default localdata;
export { data, localdata };