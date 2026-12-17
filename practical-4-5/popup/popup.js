const $ = id => document.getElementById(id);
let tabId = null, currentHost = "", currentState = null;

async function sendToActiveTab(message) {
  const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
  if (!tab?.id) throw new Error("Активная вкладка не найдена");
  tabId = tab.id;
  return chrome.tabs.sendMessage(tab.id,message);
}
function showStats(stats) {
  $("stats").replaceChildren();
  [["Слова",stats.wordCount],["Чтение",stats.readingTimeMin+" мин"],["Заголовки",stats.headingsCount],
   ["Ссылки",stats.linksCount],["Внешние",stats.externalLinksCount],["Img без alt",stats.imagesWithoutAlt]].forEach(([name,value])=>{
    const item=document.createElement("div");item.className="metric";
    const b=document.createElement("b");b.textContent=value;
    const span=document.createElement("span");span.textContent=name;item.append(b,span);$("stats").append(item);
  });
}
async function loadNotes() {
  const result=await chrome.runtime.sendMessage({type:"GET_ALL_NOTES"});
  const root=$("notes");root.replaceChildren();
  if(!result?.ok || !result.notes?.length){const empty=document.createElement("p");empty.className="empty";empty.textContent="Сохранённых заметок пока нет";root.append(empty);return;}
  result.notes.forEach(item=>{
    const card=document.createElement("article");card.className="note";
    const title=document.createElement("strong");title.textContent=item.hostname;
    const body=document.createElement("p");body.textContent=item.note;
    const actions=document.createElement("div");actions.className="note-actions";
    const open=document.createElement("button");open.textContent="Открыть домен";
    open.addEventListener("click",()=>chrome.tabs.create({url:"https://"+item.hostname}));
    const remove=document.createElement("button");remove.textContent="Удалить";
    remove.addEventListener("click",async()=>{
      await chrome.runtime.sendMessage({type:"SAVE_DOMAIN_NOTE",payload:{hostname:item.hostname,note:""}});
      if(item.hostname===currentHost && tabId){try{await chrome.tabs.sendMessage(tabId,{type:"SYNC_NOTE"});}catch{}}
      await loadNotes();
    });
    actions.append(open,remove);card.append(title,body,actions);root.append(card);
  });
}
async function init() {
  try {
    const response=await sendToActiveTab({type:"GET_STATS"});
    if(!response?.ok) throw new Error("Нет ответа от инспектора");
    const s=response.stats;currentState=response.state;currentHost=s.hostname;
    $("domain").textContent=currentHost;showStats(s);$("status").textContent=s.title || currentHost;
    $("headings").checked=currentState.headings;$("images").checked=currentState.images;
    $("toggleWidget").textContent=currentState.widgetVisible?"Скрыть виджет":"Показать виджет";
  } catch {
    $("domain").textContent="Недоступная вкладка";
    $("status").textContent="На этой странице инспектор недоступен";
    $("stats").replaceChildren();$("toggleWidget").disabled=true;$("headings").disabled=true;$("images").disabled=true;
  }
  try{await loadNotes();}catch{$("notes").textContent="Не удалось загрузить заметки";}
}
$("toggleWidget").addEventListener("click",async()=>{
  if(tabId===null)return;
  try{currentState= (await chrome.tabs.sendMessage(tabId,{type:"TOGGLE_WIDGET"})).state;
    $("toggleWidget").textContent=currentState.widgetVisible?"Скрыть виджет":"Показать виджет";
  }catch{$("status").textContent="На этой странице инспектор недоступен";}
});
$("headings").addEventListener("change",async e=>{
  try{currentState=(await chrome.tabs.sendMessage(tabId,{type:"SET_HIGHLIGHT",payload:{kind:"headings",enabled:e.target.checked}})).state;}
  catch{$("status").textContent="Не удалось связаться с инспектором";}
});
$("images").addEventListener("change",async e=>{
  try{currentState=(await chrome.tabs.sendMessage(tabId,{type:"SET_HIGHLIGHT",payload:{kind:"images",enabled:e.target.checked}})).state;}
  catch{$("status").textContent="Не удалось связаться с инспектором";}
});
init();