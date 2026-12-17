import Link from 'next/link';
interface Post{id:string;title:string}
export default function Blog(){const posts:Post[]=[{id:'1',title:'Введение в App Router'},{id:'2',title:'Layouts и Templates'},{id:'3',title:'Клиентская навигация'}];return <><h1>Блог</h1><p>Выберите публикацию:</p><ul>{posts.map(post=><li key={post.id}><Link href={`/blog/${post.id}`}>{post.title}</Link></li>)}</ul></>}
