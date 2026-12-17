interface Props{params:Promise<{courseId:string}>}
const titles:Record<string,string>={nextjs:'Next.js с нуля',react:'Основы React'};
export default async function CoursePage({params}:Props){const {courseId}=await params;return <><h1>{titles[courseId]??`Курс ${courseId}`}</h1><p>Динамическая страница курса. Идентификатор: {courseId}</p></>}
