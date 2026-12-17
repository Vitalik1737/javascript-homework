const path=require('node:path');
function safeFilePath(root,name){if(typeof name!=='string'||!name||name!==path.basename(name)||name==='.'||name==='..'){const e=new Error('Недопустимое имя файла');e.status=400;throw e}const base=path.resolve(root),full=path.resolve(base,name);if(!full.startsWith(base+path.sep)){const e=new Error('Path Traversal запрещён');e.status=400;throw e}return full}
module.exports={safeFilePath};
