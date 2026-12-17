import type {ReactNode} from 'react';
export default function BlogLayout({children}:{children:ReactNode}){return <section className="panel"><h2>Раздел «Блог»</h2><p>Этот layout сохраняется при переходах между страницами раздела блога.</p>{children}</section>}
