import type {ReactNode} from 'react';
import Link from 'next/link';
export default function CoursesLayout({children}:{children:ReactNode}){return <section className="panel"><h2>Учебный раздел «Курсы»</h2><p>Вложенный layout для всех страниц курсов.</p><Link href="/courses/nextjs">Курс Next.js</Link><div>{children}</div></section>}
