(() => {
  "use strict";
  const {el}=AtlasBooks,{TeX,data,topic}=AtlasStudyData;
  const active=new URLSearchParams(location.search).get("lab");
  const key=Object.hasOwn(data,active)?active:"limit";
  const nav=document.getElementById("lab-choices"),section=document.getElementById("lab-workspace");
  for(const [option,entry] of Object.entries(data)) {
    const link=Object.assign(el("a",entry.title,"study-button"),{href:"labs.html?lab="+option+"#lab-stage"});
    if(key===option)link.setAttribute("aria-current","page");
    nav.append(link);
  }
  window.AtlasSite?.compactNavigation(nav,"切换互动实验");
  const current=data[key],lab=AtlasStudy.workspace(key,current);
  const back=Object.assign(el("a","回到对应课程的定义与证明","study-step-link"),{
    href:topic(current.route,"#definition")
  });
  const heading=el("header",null,"lab-heading");
  heading.append(el("h2",current.title),el("p",TeX(current.explore),"study-prompt"));
  section.replaceChildren(heading,lab.node,back);
  lab.start();
  if (Object.hasOwn(data,active) && !location.hash && matchMedia("(max-width: 960px)").matches) {
    document.getElementById("lab-stage").scrollIntoView({block:"start"});
  }
})();
