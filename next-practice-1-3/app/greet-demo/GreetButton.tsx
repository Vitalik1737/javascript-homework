'use client';
import {useState} from 'react';
import {greet} from '../actions';
export default function GreetButton(){const [message,setMessage]=useState('');const [loading,setLoading]=useState(false);async function handleClick(){setLoading(true);try{setMessage(await greet('Студент'));}finally{setLoading(false);}}return <><button onClick={handleClick} disabled={loading}>{loading?'Загрузка...':'Поздороваться'}</button><p>{message}</p></>;}