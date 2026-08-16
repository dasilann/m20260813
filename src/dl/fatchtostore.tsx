
import { useEffect } from 'react';
//import fetchCoinData from './coins';


async function fetchdata(url: string) {
   const response = await fetch(url);
  if (!response.ok) {
    throw new Error(` API request failed: ${response.status}`);
  }
  return response.json();
}


 async function Fatchtostore() {
        const url =  
           'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'

        const data = await fetchdata(url); 
        return data

    }

export {  fetchdata };
