(() => {
  "use strict";
  const {info,load,loadCourse,topic,catalogUrl}=AtlasBooks;

  async function mapped(volume) {
    if(volume.source)return loadCourse(volume.source);
    const all=new Map();
    for(const source of new Set(volume.chapters.flatMap(c=>c.refs.map(r=>r.split(/[:/]/)[0]))))all.set(source,load(source));
    const books=new Map(await Promise.all([...all].map(async ([source,request])=>[source,await request])));
    const chapters=volume.chapters.map(({title,refs})=>{
      const seen=new Set();
      const entries=refs.flatMap(ref=>{
        const [source,identifier]=ref.split(/[:/]/);
        const book=books.get(source);
        const start=ref.includes(":")?Number(identifier)-1:book.chapters.findIndex(c=>c.entries.some(e=>e.id===identifier));
        const chapter=book.chapters[start];
        if(!chapter)throw Error("Invalid chapter mapping: "+ref);
        const selected=ref.includes(":")?chapter.entries:chapter.entries.filter(e=>e.id===identifier);
        return selected.filter(e=>{
          const route=source+"/"+e.id;
          if(seen.has(route))return false;
          seen.add(route);
          return true;
        }).map(e=>({...e,mappedSource:source,mappedChapter:start}));
      });
      return {title,entries,routes:[...seen]};
    });
    return {name:volume.name,chapters};
  }

  function addContext(href,context) {
    if(!context?.edition)return href;
    const [path,q]=href.split("?");
    const params=new URLSearchParams(q);
    params.set("edition",context.edition);
    if(context.volume)params.set("volume",context.volume);
    if(context.chapter)params.set("chapter",context.chapter);
    if(context.catalogLevel)params.set("catalogLevel",context.catalogLevel);
    return path+"?"+params;
  }
  const courseLink=(level,key,edition,chapter)=>addContext(catalogUrl(level,key,chapter),{edition});
  const lessonLink=(source,entry,context)=>addContext(topic(entry.mappedSource??source,entry),context);
  const valid=({edition,volume,chapter},level)=>{
    if(!Number.isSafeInteger(Number(chapter))||Number(chapter)<1||!volume)return null;
    if(level==="university"){
      const book=window.AtlasUnivEditionMaps?.map?.[edition];
      return book?.course===volume?book:null;
    }
    const shelf=window.AtlasSchoolEditionMaps?.map?.[edition]?.[level];
    return shelf && Object.hasOwn(shelf,volume)?shelf[volume]:null;
  };
  function adjacent(table,context,direction) {
    const chapter=Number(context.chapter)+direction;
    if(chapter<1)return null;
    const neighbor=table.chapters[chapter-1];
    if(!neighbor)return null;
    const entry=neighbor.entries.at(direction===1?0:-1);
    return [lessonLink(neighbor.source,entry,{...context,chapter}),entry.title];
  }
  window.AtlasEditionNavigation={mapped,courseLink,lessonLink,valid,adjacent};
})();
