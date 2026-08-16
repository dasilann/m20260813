import Select, { type SingleValue, type StylesConfig } from 'react-select';
import styles from '../commonComponents/myselect.module.css';
import { useState } from 'react';

export type ColorOption = {
  value: string | number;
  label: string;
};

type MyselectProps = {
  data: Array<{ kod: number; val: string }>;
  onChange?: (choice: SingleValue<ColorOption> | null) => void;
  
};

function Myselect({ data, onChange }: MyselectProps) {
  const [selectedOption, setSelectedOption] = useState<SingleValue<ColorOption> | null>(null);
  const handleChange = (choice: SingleValue<ColorOption> | null) => {
    setSelectedOption(choice);
    onChange?.(choice);
  };
  //const typeOptions = data.map((kod) => ({
  //value: kod.value,
  //label: kod.label,
//})) 
const typeOptions = data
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
    backgroundColor: 'black',
    padding: '0 0px',
    margin: 0,
    border: 'none',
    boxShadow: 'none',
    width: '100x',
    minHeight: '25px',
    height: '25px',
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
    color: '#000',
    textAlign: 'right',
  }),
};

  return (
    <> 
        <Select
          onChange={handleChange}
          className={styles.select}
          classNamePrefix="react-select"
          options={typeOptions}
          value={selectedOption}
          isSearchable={true}
          isClearable={true}
          placeholder="type..."
          styles={customStyles}
        />
    </>  
  );
}

export default Myselect;

