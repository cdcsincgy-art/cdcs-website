"use client";
import { useEffect, useRef, useState } from "react";

type Section = {id:string; label:string};
export function SectionNavigator({sections}:{sections:Section[]}) {
  const [active,setActive]=useState("");
  const nav=useRef<HTMLElement>(null);
  useEffect(()=>{
    let frame=0;
    let previous:string|undefined;
    const update=()=>{
      frame=0;
      const offset=(nav.current?.getBoundingClientRect().bottom??140)+24;
      let current="";
      for(const s of sections){
        const el=document.getElementById(s.id);
        if(el&&el.getBoundingClientRect().top<=offset)current=s.id;
      }
      if(previous!==current){previous=current;setActive(current);}
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);if(frame)cancelAnimationFrame(frame);};
  },[sections]);
  useEffect(()=>{
    const el=nav.current?.querySelector<HTMLElement>('[aria-current="location"]');
    if(!el||!nav.current)return;
    const row=nav.current.querySelector<HTMLElement>("[data-section-nav-row]");
    if(!row)return;
    const a=el.getBoundingClientRect(),b=row.getBoundingClientRect();
    if(a.left<b.left||a.right>b.right)row.scrollLeft+=a.left-b.left-(b.width-a.width)/2;
  },[active]);
  return <nav ref={nav} aria-label="Explore this page" className="section-navigator sticky z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
    <div data-section-nav-row className="container-page flex gap-2 overflow-x-auto py-2">
      {sections.map(s=><a key={s.id} href={"#"+s.id} aria-current={active===s.id?"location":undefined} className={"flex min-h-10 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 "+(active===s.id?"bg-navy-900 text-white":"text-navy-900 hover:bg-slate-100")}>{s.label}</a>)}
    </div>
  </nav>;
}
