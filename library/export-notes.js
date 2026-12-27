(() => {
  "use strict";
  const {el}=AtlasBooks;
  const math=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|«([^»]*)»/g;
  const latexSymbols={"%":"\\%","$":"\\$","&":"\\&","#":"\\#","_":"\\_","{":"\\{","}":"\\}",
    "\\":"\\textbackslash{}","^":"\\textasciicircum{}","~":"\\textasciitilde{}",
    "≤":"\\ensuremath{\\le}","≥":"\\ensuremath{\\ge}","×":"\\ensuremath{\\times}","÷":"\\ensuremath{\\div}",
    "−":"\\ensuremath{-}","±":"\\ensuremath{\\pm}","∞":"\\ensuremath{\\infty}","→":"\\ensuremath{\\to}",
    "α":"\\ensuremath{\\alpha}","β":"\\ensuremath{\\beta}","ε":"\\ensuremath{\\varepsilon}","δ":"\\ensuremath{\\delta}","π":"\\ensuremath{\\pi}"};
  const mathematicalGlyphs={
    σ:"sigma",μ:"mu",λ:"lambda",τ:"tau",ω:"omega",Ω:"Omega",θ:"theta",Δ:"Delta",ρ:"rho",Φ:"Phi",ν:"nu",
    γ:"gamma",η:"eta",ζ:"zeta",φ:"phi",ψ:"psi",χ:"chi",ξ:"xi",κ:"kappa",Σ:"Sigma",Γ:"Gamma",
    "ℤ":"mathbb{Z}","ℚ":"mathbb{Q}","ℝ":"mathbb{R}","ℂ":"mathbb{C}","ℕ":"mathbb{N}",
    "⊂":"subset","⊕":"oplus","≡":"equiv","≠":"ne","√":"surd","∈":"in","∂":"partial","∇":"nabla",
    "⇒":"Rightarrow","′":"prime","∩":"cap","⊥":"perp"
  };
  for(const [symbol,macro] of Object.entries(mathematicalGlyphs))latexSymbols[symbol]="\\ensuremath{\\"+macro+"}";
  for(const [i,digit] of Array.from("₀₁₂₃₄₅₆₇₈₉").entries())latexSymbols[digit]="\\textsubscript{"+i+"}";
  for(const [i,digit] of Array.from("⁰¹²³⁴⁵⁶⁷⁸⁹").entries())latexSymbols[digit]="\\textsuperscript{"+i+"}";
  for(const [i,digit] of Array.from("①②③④⑤⑥⑦⑧⑨⑩").entries())latexSymbols[digit]="("+String(i+1)+")";
  Object.assign(latexSymbols,{"ᵏ":"\\textsuperscript{k}","ᵖ":"\\textsuperscript{p}","⁺":"\\textsuperscript{+}","⁻":"\\ensuremath{^{-}}"});
  const escapeTex=text=>Array.from(text,c=>latexSymbols[c]??c).join("");
  const escapeMd=text=>text.replace(/[\\`*_#<>$]/g,"\\$&").replace(/\]\(/g,"]\\(");
  function convert(text,format){
    text=String(text??"");
    const literal=format==="tex"?escapeTex:escapeMd;
    let content="",index=0;
    for(const hit of text.matchAll(math)){
      content+=literal(text.slice(index,hit.index));
      const [,inline,display,wrapped]=hit;
      const inner=inline??display??wrapped;
      if(format==="tex"){
        // The XeTeX math font has no CJK glyphs. Preserve existing text groups.
        const formula=inner.replace(/\\(?:text|operatorname|mathrm)\{[^{}]*\}|[\p{Script=Han}]+/gu,
          part=>part.startsWith("\\")?part:"\\text{"+part+"}");
        const breakBefore=hit.index>0&&formula.length>28?"\\allowbreak{}":"";
        content+=display!==undefined?"\\["+formula+"\\]":breakBefore+"\\("+formula+"\\)";
      }else content+=display!==undefined?"\n\n$$\n"+inner+"\n$$\n\n":"$"+inner+"$";
      index=hit.index+hit[0].length;
    }
    return content+literal(text.slice(index));
  }
  function build(title,lessons,format){
    const latex=format==="tex";
    const out=latex?["% !TEX program = xelatex","\\documentclass[UTF8]{ctexart}","\\usepackage{amsmath,amssymb}",
      "\\usepackage[margin=24mm]{geometry}","\\title{"+convert(title,format)+"}","\\author{数学图志}","\\date{}",
      "\\setlength{\\emergencystretch}{12em}","\\begin{document}","\\maketitle"]:["# "+convert(title,format)];
    function heading(text,level){
      const commands={2:"section*",3:"subsection*",4:"paragraph*"};
      out.push(latex?"\\"+commands[level]+"{"+convert(text,format)+"}":"#".repeat(level)+" "+convert(text,format));
    }
    for(const {entry,proof} of lessons){
      const level=lessons.length===1&&entry.title===title?2:3;
      if(level===3)heading(entry.title,2);
      heading(entry.kind||"陈述",level);
      out.push(convert(entry.statement,format));
      if(proof){
        heading("证明",level);
        out.push(convert(proof.idea,format));
        for(const {title:step,body} of proof.steps){
          heading(step,level+1);
          out.push(convert(body,format));
        }
      }
      if(entry.example){
        heading("示范",level);
        out.push(convert(entry.example,format));
      }
      if(entry.pitfall){
        heading("反例与适用条件",level);
        out.push(convert(entry.pitfall,format));
      }
    }
    if(latex)out.push("\\end{document}");
    return out.join("\n\n")+"\n";
  }
  async function exportTo(title,records,format){
    const lessons=await Promise.all(records.map(async record=>({...record,proof:await window.AtlasLessonSupplements?.proof(record.route).catch(()=>null)})));
    const content=build(title,lessons,format);
    const href=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const name=title.replace(/[\\/:*?"<>|]/g," ").trim().slice(0,80);
    const a=Object.assign(el("a"),{href,download:(name||"数学讲义")+"."+format});
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
  }
  function menu(title,records){
    const details=el("details",null,"notes-export");
    const list=el("div",null,"notes-export-options");
    const status=el("p");
    status.setAttribute("role","status");
    for(const [label,format] of [["Markdown (.md)","md"],["LaTeX (.tex)","tex"]]){
      const button=Object.assign(el("button","导出 "+label),{type:"button"});
      button.onclick=async()=>{
        button.disabled=true;
        try {await exportTo(title,records,format);details.open=false;}
        catch {status.textContent="讲义暂时无法生成，请重试。";}
        finally {button.disabled=false;}
      };
      list.append(button);
    }
    list.append(status);
    details.append(el("summary","导出讲义"),list);
    details.addEventListener("keydown",event=>{
      if(event.key==="Escape"){details.open=false;details.querySelector("summary").focus();}
    });
    return details;
  }
  window.AtlasExportNotes={convert,build,menu};
})();
