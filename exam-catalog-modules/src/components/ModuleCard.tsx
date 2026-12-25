'use client';
import Link from 'next/link';
import type { CourseModule } from '@/data/modules';
type Props = Pick<CourseModule,'id'|'title'|'track'|'hours'|'level'|'shortDesc'> & { favorite:boolean; toggle:(id:number)=>void };
export default function ModuleCard(p:Props){return <article className="card"><div className="line"><span className="tag">{p.track}</span><button aria-label="Переключить избранное" onClick={()=>p.toggle(p.id)}>{p.favorite?'★':'☆'}</button></div><Link href={`/modules/${p.id}`}><h3>{p.title}</h3><p>{p.shortDesc}</p></Link><small>{p.hours} ч. · {p.level}</small><Link href={`/modules/${p.id}`}>Подробнее ↗</Link></article>}