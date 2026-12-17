'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import type {CSSProperties} from 'react';
export default function NavBar(){const pathname=usePathname();const router=useRouter();const linkStyle=(href:string):CSSProperties=>({marginRight:16,fontWeight:pathname===href?'bold':'normal',textDecoration:pathname===href?'underline':'none'});return <nav className="nav"><Link href="/" style={linkStyle('/')}>Главная</Link><Link href="/about" style={linkStyle('/about')}>О нас</Link><Link href="/blog" style={linkStyle('/blog')}>Блог</Link><Link href="/courses" style={linkStyle('/courses')}>Курсы</Link><button onClick={()=>router.push('/about')}>Перейти к «О нас»</button></nav>}
