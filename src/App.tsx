import { Routes,   Route, data }        from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { GetData } from './slices/coinSlice'; // Adjust the import path as needed
import { setKods } from './slices/kodsSlice'; // Adjust the import path as needed
import Debug from './debug/debug.tsx';
//import {tostore}       from './dl/expences.ts';
import MyFooter       from './footer/footer';
import MyHeader       from './header/header';
import About          from './about/about';
import Eis            from './eis/eis';
import MainMenu       from './menues/menue';
import NotFound       from './notfound/NotFound.tsx';
import Pdf            from './commonComponents/pdf.tsx'
import List           from './list/list.tsx'

import { fetchdata } from './dl/fatchtostore';


//import './App.module.css';

//import { useContext } from 'react';

interface productconst {

    recname         : string
    recprice?        : number
    recdescription? : string
    picpath?        : string
}

/*
async function getdata(fromapi:string) {
  const response = await fetch(fromapi);
const fromapicoins = await response.json();
return fromapicoins
}
  */
function App() {
  const dispatch = useDispatch(); 
  useEffect(() => {
    const loadData = async () => {
      try {
        const url =     
          'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'

        const data = await fetchdata(url);
        const tostore = Array.isArray(data?.drinks)
          ? data.drinks.map((item: any) => 
            item.strCategory)
          : [];

        const tostoreindexed = 
        tostore.map((val: any, index: number) => ({
          kod:index,
          val: val,
        }));
        dispatch(setKods({ drinks: tostoreindexed }));
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };

    loadData();
  }, []);

  return (

    <>
     

    <section id="center">
      <Routes>
        <Route path='/'                 element={<MainMenu />} />
        <Route path='/about'            element={<About />} />
        <Route path='/list'             element={<List />} />
        <Route path='/eis'              element={<Eis />} />
        <Route path='/pdf'              element={<Pdf />} />
        <Route path="*"                 element={<NotFound />} />
      </Routes>

      <MyHeader />
      
      <MyFooter remp="כל הזכויות שמורות לחברת ד.א.ס בעמ" sender="app" backbutton={true} newbutton={false} />
    </section>

    </>
  )
}

export default App
