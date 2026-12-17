import Link from 'next/link';
export default function Courses(){return <><h1>Курсы</h1><p>Доступные учебные программы:</p><ul><li><Link href="/courses/nextjs">Next.js с нуля</Link></li><li><Link href="/courses/react">Основы React</Link></li></ul></>}
