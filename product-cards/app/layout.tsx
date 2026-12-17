import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Коллекция керамики — Product Cards', description: 'Адаптивная сетка карточек товаров на Next.js и Tailwind CSS' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }
