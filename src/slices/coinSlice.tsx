import { createSlice } from "@reduxjs/toolkit"
import { mySetLocal } from "../dl/localStorage";

const coinSlice = createSlice({
    name: "coins", 
    initialState:  {coindata: [],follow: [] as number[],search:""},
    reducers: {
        GetData: (state, action) => {
           state.coindata = action.payload.coindata
        },
        setFollow: (state, action) => {
            const found = state.follow.indexOf(Number(action.payload.id));
            if (found === -1) {
                if (state.follow.length >= 5) {
                    alert ("You can only follow up to 5 coins at a time.");
                } else {
                    state.follow.forEach((id) => {
                       state.follow[id]=state.follow[id]+1
                    })
                    state.follow.push(0);
                    const removed = state.coindata.splice(Number(action.payload.id), 1);
                    state.coindata.unshift(removed[0]); 
                }

            } else {
                state.follow.splice(found, 1);
            }

        },
        SetSearch: (state, action) => {
            state.search = action.payload.search;

        },
        SetData: (state, action) => {
            const cleanString = JSON.stringify({ coindata: state.coindata, kods: state.kods });
            mySetLocal("expence", JSON.parse(cleanString))
        },
       
        DelRec: (state, action) => {
            const indextodel = Number(action.payload.recindex);
            state.coindata.splice(indextodel, 1);
        },

        UpdateRec: (state, action) => {
            const indextoupdate = Number(action.payload.recindex);
            const newrec = action.payload.newrec;
           //newrec.map((fld) => {
           //     state.data[indextoupdate][fld[0]] = fld[1];
            //});
            for (const fld of newrec) {
               // alert(`updating record ${indextoupdate} field ${fld[0]} with value ${fld[1]}`)
                if (fld[0] && fld[1]) {
                    state.coindata[indextoupdate][fld[0]] = fld[1];
                    // state.data[indextoupdate][fld[0]] = fld[1];
                }
            }
            console.log (state.coindata)

        },

        UpdateAllRec: (state, action) => {
            mySetLocal("expence", JSON.stringify({expdata: state.expdata, kods: state.kods}))
        },

    },
});

//setLastName: (state, action) => {
//    state.lastName = action.payload[1]



export const { GetData, SetData, DelRec, UpdateRec, UpdateAllRec, setFollow } = coinSlice.actions
export default coinSlice.reducer