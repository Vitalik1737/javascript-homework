import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Мой первый Next.js проект',description:'Учебный проект для практической работы по Next.js'};
export default function RootLayout({children}:{readonly children:React.ReactNode}) { return <html lang="ru"><body>{children}</body></html>; }
