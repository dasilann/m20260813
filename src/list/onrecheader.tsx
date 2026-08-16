
import  styles          from './onerec.module.css'
import type { RootState }   from "../store/store";
import { useDispatch, useSelector } from "react-redux";
/*
      style="color: blue; font-size: 16px; font-weight: bold;"
  display: flex,
  flex-direction: row,
  align-items: center,
  justify-content: center,
  width: 100%,
  padding-top: 20px,
  box-sizing: border-box,
"
*/


function OnrecHeader(){
    const dispatch = useDispatch();

    return (
        <>
            
        <div className={styles.searchRow}>
            <input
                type="text"
                className={styles.serchInput}
                placeholder="search"
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        console.log('search:', e.currentTarget.value);
                        dispatch({ type: 'coins/SetSearch', payload: { search: e.currentTarget.value } });
                    }

                }}
            />
        </div>
        </>
    )
}
export default OnrecHeader;