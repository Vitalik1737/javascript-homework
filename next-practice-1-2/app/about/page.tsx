import Counter from './Counter';
async function getInfo(){return {title:'О проекте',description:'Данные получены на сервере без useEffect. Эта страница использует Server Component.'};}
export default async function AboutPage(){const info=await getInfo();return <main><nav><a href="/">Главная</a><a href="/about">О проекте</a></nav><h1>{info.title}</h1><p>{info.description}</p><section className="panel"><h2>Client Component — счётчик</h2><p>Нажми на кнопку: значение изменяется в браузере с помощью React useState.</p><Counter/></section></main>;}
