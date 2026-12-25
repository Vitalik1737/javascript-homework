'use client';
import {useEffect,useMemo,useState} from 'react';
import {COURSE_MODULES,type ModuleTrack} from '@/data/modules';
import ModuleCard from './ModuleCard';
export default function Catalog(){
const [q,Sq]=useState(''),[track,St]=useState<'Все'|ModuleTrack>('Все'),[sort,Ss]=useState('asc'),[only,So]=useState(false),[f,Sf]=useState<number[]>([]);
useEffect(()=>{try{Sf(JSON.parse(localStorage.getItem('module-favorites')||'[]'))}catch{}},[]);
useEffect(()=>{localStorage.setItem('module-favorites',JSON.stringify(f))},[f]);
const toggle=(id:number)=>Sf(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
const items=useMemo(()=>COURSE_MODULES.filter(x=>x.title.toLowerCase().includes(q.toLowerCase())).filter(x=>track==='Все'||x.track===track).filter(x=>!only||f.includes(x.id)).sort((a,b)=>sort==='asc'?a.hours-b.hours:b.hours-a.hours),[q,track,sort,only,f]);
return <main className="wrap"><section className="hero"><span>УЧЕБНАЯ ПРОГРАММА</span><h1>Каталог учебных модулей</h1><p>Изучайте направления, выбирайте свой темп и сохраняйте интересные темы.</p><b>06 модулей · 03 направления · 120 часов</b></section><section className="filters"><input placeholder="Поиск по названию..." value={q} onChange={e=>Sq(e.target.value)}/><select value={track} onChange={e=>St(e.target.value as 'Все'|ModuleTrack)}><option>Все</option><option>Frontend</option><option>Backend</option><option>Инструменты</option></select><select value={sort} onChange={e=>Ss(e.target.value)}><option value="asc">Сначала меньше часов</option><option value="desc">Сначала больше часов</option></select><button onClick={()=>So(x=>!x)}>{only?'★':'☆'} Только избранное ({f.length})</button></section><h2>{only?'Избранные модули':'Все модули'} · {items.length}</h2><div className="grid">{items.length?items.map(x=><ModuleCard key={x.id} {...x} favorite={f.includes(x.id)} toggle={toggle}/>):<p>Модули не найдены. Измените запрос или фильтры.</p>}</div></section></main>
}