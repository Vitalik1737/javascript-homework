import type {ReactNode} from 'react';
import NavBar from './components/NavBar';
import './globals.css';
export const metadata={title:'Практическая работа — маршрутизация Next.js',description:'Навигация, layouts и templates'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="ru"><body><NavBar/><main className="main">{children}</main></body></html>}
