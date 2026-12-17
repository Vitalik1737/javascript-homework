import Link from 'next/link';
interface Props{params:Promise<{id:string}>}
export default async function PostPage({params}:Props){const {id}=await params;return <><h1>Пост №{id}</h1><p>Это содержимое публикации с идентификатором {id}.</p><Link href={`/blog/${id}/comments/5`}>Открыть комментарий №5</Link></>}
