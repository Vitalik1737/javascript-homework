import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
export const metadata: Metadata = { title: 'Практическая работа 1.3', description: 'Server и Client Components в Next.js' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body><main><nav><Link href="/">Главная</Link><Link href="/server-demo">Server Component</Link><Link href="/client-demo">Client Component</Link><Link href="/greet-demo">Server Function</Link><Link href="/about">О нас</Link><Link href="/blog/nextjs-vvedenie">Динамический маршрут</Link><Link href="/products/1">Товар</Link></nav>{children}</main></body></html>; }