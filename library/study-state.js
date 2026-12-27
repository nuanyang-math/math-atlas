(() => {
  "use strict";
  const key="math-atlas-study-v1";
  let local={recent:[],lessons:{}},durable=true,unsaved=false;
  function get() {
    if(unsaved)return local;
    try {
      const raw=localStorage.getItem(key);
      if(raw) {
        const value=JSON.parse(raw);
        if(Array.isArray(value?.recent)&&value.lessons&&typeof value.lessons==="object")local=value;
      }
    } catch {durable=false;}
    return local;
  }
  function store(value) {
    local=value;
    try {
      localStorage.setItem(key,JSON.stringify(value));
      durable=true;unsaved=false;
    } catch {durable=false;unsaved=true;}
    return durable;
  }
  function visit(route,title) {
    const value=get();
    const recent=[{route,title},...value.recent.filter(item=>item.route!==route)].slice(0,16);
    store({...value,recent,lessons:{...value.lessons,[route]:{...value.lessons[route],title}}});
  }
  function update(route,patch) {
    const value=get();
    return store({...value,lessons:{...value.lessons,[route]:{...value.lessons[route],...patch}}});
  }
  function entry(route){return get().lessons[route]||{};}
  function saved() {
    const items=get().saved;
    return Array.isArray(items)?items.filter(item=>item && typeof item.id==="string"):[];
  }
  function remove(id) {
    return store({...get(),saved:saved().filter(item=>item.id!==id)});
  }
  // Use a stable content key even when the current edition or step changes.
  function bindSave(button,item,offLabel=button.textContent,onLabel="已收藏") {
    function sync(){
      const on=saved().some(record=>record.id===item.id);
      button.setAttribute("aria-pressed",String(on));
      button.textContent=on?onLabel:offLabel;
      button.title=on?"从我的书架移除":"保存到当前浏览器";
    }
    button.hidden=false;
    button.onclick=()=>{
      const items=saved();
      const exists=items.some(record=>record.id===item.id);
      const ok=exists?remove(item.id):store({...get(),saved:[item,...items]});
      sync();
      window.AtlasSite?.toast(ok?(exists?"已从书架移除":"已保存到我的书架"):"当前浏览器无法保存，变更仅在本页有效。",ok?"ok":"warn");
    };
    button.refreshSave=sync;
    button.dataset.shelfItem=item.id;
    sync();
    return button;
  }
  function refresh(){
    document.querySelectorAll("[data-shelf-item]").forEach(button=>button.refreshSave?.());
  }
  window.addEventListener("pageshow",refresh);
  window.addEventListener("storage",event=>{
    if(event.key!==key&&event.key!==null)return;
    if(!event.newValue&&!unsaved)local={recent:[],lessons:{}};
    refresh();
  });
  window.AtlasStudyState={visit,update,entry,saved,remove,bindSave,lessons:()=>get().lessons,
    recent:()=>get().recent,durable:()=>durable};
})();
