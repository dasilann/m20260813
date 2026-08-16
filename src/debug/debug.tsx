
import GenImg           from '../Genimg/GenImg';
//import CounterPage    from '../components/counter.tsx'
//import WorkersPage    from '../components/workers.tsx';
import AskGemini      from '../ai/aiclient.tsx';

import {  useNavigate } from 'react-router-dom';
import style from './menue.module.css'
import { useEffect } from 'react';
import fetchCoinData from '../dl/coins';
import { useState } from 'react';
interface HeaderProps {
    sender?: string;
    remp?: string;
    backbutton?: boolean;
    newbutton?: boolean;
}

function Debug() {

useEffect(() => {
  const loadCoinData = async () => {
    try {
      const data = await fetchCoinData();
    } catch (error) {
      console.error('Failed to fetch coin data', error);
    }
  };

  void loadCoinData();
}, []);
    


    const navigate = useNavigate();
    return (
        <>                         
    <AskGemini> </AskGemini>
    {/* <CounterPage></CounterPage> */}
    {/* <WorkersPage></WorkersPage> */}
        </>
    );
}

export default Debug;
