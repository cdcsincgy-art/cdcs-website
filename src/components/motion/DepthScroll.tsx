"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Viewport-linked depth, including touch browsers without scroll timelines.
 * Only visible frames update, via one passive listener and a single RAF. */
export function DepthScroll(){
  const pathname=usePathname();
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const selector="[data-depth-scene], [data-depth-scroll]";
    const visible=new Set<HTMLElement>();
    const all=new Set<HTMLElement>();
    let frame=0;
    const clear=(el:HTMLElement)=>{el.style.removeProperty("--depth-scroll-y");el.style.removeProperty("--depth-scroll-angle");};
    const update=()=>{
      frame=0;
      if(!media.matches){all.forEach(clear);return;}
      const h=window.innerHeight||1;
      for(const el of visible){
        if(!el.isConnected){visible.delete(el);all.delete(el);continue;}
        const rect=el.getBoundingClientRect();
        const p=Math.max(-1,Math.min(1,(h/2-(rect.top+rect.height/2))/(h/2+rect.height/2)));
        el.style.setProperty("--depth-scroll-y",(p*Math.min(24,rect.height*.065)).toFixed(1)+"px");
        el.style.setProperty("--depth-scroll-angle",(p*13).toFixed(2)+"deg");
      }
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const io=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{
      for(const e of entries){const el=e.target as HTMLElement;if(e.isIntersecting)visible.add(el);else{visible.delete(el);clear(el);}}
      schedule();
    },{rootMargin:"100px"});
    const scan=()=>{document.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(all.has(el))return;all.add(el);if(io)io.observe(el);else visible.add(el);});schedule();};
    scan();
    const mo=new MutationObserver(scan);mo.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    media.addEventListener("change",schedule);
    return()=>{mo.disconnect();io?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);all.forEach(clear);};
  },[pathname]);
  return null;
}
