import styles from './eis.module.css';
import Select, { type SingleValue, type StylesConfig } from 'react-select';
import { useState } from 'react';
import AskGemini from '../ai/aiclient.tsx';
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from '../store/store';
import { setPrompt } from "../slices/aiSlice";

type ColorOption = {
  value: number;
  label: string;
};

type EisKod = {
  kod: number;
  val: string;
};

type EisData = {
  kods?: EisKod[];
};

type CoinRecord = {
  [key: string]: string | number | null | undefined;
};

const fldarray = [
  "name",
  "current_price",
  "market_cap",
  "volume_24h",
  "high_24h",
  "low_24h",
  
]

function rectoAi(prefix:string,rec: CoinRecord,suffix:string): string {
  let str = "";
  for (const key in rec) {
    if ( fldarray.includes(key)) {
      str += `${key}: ${rec[key]}\n`;
    }
  }
  
  return prefix + str + suffix;
}
function Eis({ dataFromDl }: { dataFromDl?: EisData }) {
  const [selectedOption, setSelectedOption] = useState<SingleValue<ColorOption> | null>(null);
  const dispatch = useDispatch();
  const handleChange = (choice: SingleValue<ColorOption> | null) => {
    setSelectedOption(choice);
  };


  const typeOptions = (dataFromDl?.kods ?? []).map((kod) => ({
    value: kod.kod,
    label: kod.val,
  }));

const customStyles: StylesConfig<ColorOption, false> = {
  option: (defaultStyles, state) => ({
    ...defaultStyles,
    color: state.isSelected ? '#f3f6f2' : '#fff',
    backgroundColor: state.isSelected ? '#a0a0a0' : '#212529',
    border: 'none',
    borderBottom: 'none',
    borderRadius: '6px',
    padding: '3px 3px',
    textAlign: 'right',
  }),

  control: (defaultStyles) => ({
    ...defaultStyles,
    backgroundColor: '#c9d4df',
    padding: '0 8px',
    margin: 0,
    border: 'none',
    boxShadow: 'none',
    width: '100x',
    minHeight: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    textAlign: 'right',
  }),

  menuList: (defaultStyles) => ({
    ...defaultStyles,
    minHeight: '120px',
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

// <Graph dataFromDl={dataFromDl} />

const datatoaichozen = useSelector((state: RootState) => state.coinsdata.follow);
const coindata = useSelector((state: RootState) => state.coinsdata.coindata);
const datatoai = 
  datatoaichozen.map((chosenIndex) => coindata[chosenIndex] as CoinRecord | undefined)
  .filter((rec): rec is CoinRecord => Boolean(rec));
  
 
  return (

    <> 
      <h1 > מידע ניהולי </h1>
        <div className={styles.eisparmsClass}>
      {datatoai.length > 0 && (() => {
           const promptText = rectoAi("to buy?\n", datatoai[0], "\nPlease provide a detailed analysis and recommendation.");
           dispatch(setPrompt(promptText));
           return null;
         })()}
      </div>
      
      <AskGemini />
    </>  
  );
}

export default Eis;

