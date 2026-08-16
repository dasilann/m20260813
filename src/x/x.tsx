import { useState } from 'react';
import {  useNavigate } from 'react-router-dom';
import styles from './x.module.css';


function X() {
const navigate = useNavigate();
  return (
    <> 
    <div>
      <img className={styles.imgx} 
        src=".././public/x.png"
        onClick=    { () => {navigate(-1)}}
      >
      </img>
    </div>
    </>  
  );
}

export default X;

