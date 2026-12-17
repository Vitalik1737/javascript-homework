'use client';
import {useState} from 'react';
export default function ClientDemo(){const [count,setCount]=useState(0);return <><h1>Client Component</h1><p>Счётчик кликов: {count}</p><button onClick={()=>setCount(count+1)}>Нажми меня</button><p>Компонент использует useState и onClick.</p></>}