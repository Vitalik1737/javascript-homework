interface Props{params:Promise<{id:string;commentId:string}>}
export default async function CommentPage({params}:Props){const {id,commentId}=await params;return <><h1>Комментарий {commentId}</h1><p>К посту №{id}</p></>}
