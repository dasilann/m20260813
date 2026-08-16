import Graph  from './graph';
import styles from './eis.module.css';
import { useState } from 'react';
import Myselect from '../commonComponents/myselect';

type ColorOption = {
  value: number;
  label: string;
};

function Eis({ dataFromDl }: { dataFromDl?: any }) {
  const [selectedOption, setSelectedOption] = useState<SingleValue<ColorOption> | null>(null);

  const handleChange = (choice: SingleValue<ColorOption> | null) => {
    setSelectedOption(choice);
  };

  return (
    <> 
      <h1 > מידע ניהולי </h1>
      <div className={styles.eisparmsClass}>
      <Myselect onChange={handleChange} data={dataFromDl.kods} />
      {selectedOption ? <div>Selected: {selectedOption.label}</div> : null}
     
        <input id="sapaknum" type="number" />
        <input type="date" />
        <input type="date" />
      </div>

      <Graph dataFromDl={dataFromDl} />
    </>  
  );
}

export default Eis;

