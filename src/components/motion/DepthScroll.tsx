"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Viewport-linked depth, including touch browsers without scroll timelines.
 * Only visible frames update, via one passive listener and a single RAF. */
export function DepthScroll(){
  const pathname=usePathname();
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const selector="[data-depth-scene], [data-depth-scroll], [data-pop-scroll]";
    const visible=new Set<HTMLElement>();
    const all=new Set<HTMLElement>();
    let frame=0;
    const clear=(el:HTMLElement)=>{for(const name of ["--depth-scroll-y","--depth-scroll-angle","--pop-angle","--pop-scale","--pop-y","--pop-z"])el.style.removeProperty(name);el.removeAttribute("data-pop-active");};
    const update=()=>{
      frame=0;
      if(!media.matches){all.forEach(clear);return;}
      const h=window.innerHeight||1;
      for(const el of visible){
        if(!el.isConnected){visible.delete(el);all.delete(el);continue;}
        const rect=el.getBoundingClientRect();
        const p=Math.max(-1,Math.min(1,(h/2-(rect.top+rect.height/2))/(h/2+rect.height/2)));
        el.style.setProperty("--depth-scroll-y",(p*Math.min(24,rect.height*.065)).toFixed(1)+"px");
        el.style.setProperty("--depth-scroll-angle",(p*25).toFixed(2)+"deg");
        if(el.hasAttribute("data-pop-scroll")){
          const q=Math.max(-1,Math.min(1,(h*.53-(rect.top+rect.height/2))/(h*.48+rect.height*.25)));
          const edge=Math.abs(q);
          el.style.setProperty("--pop-angle",(-q*18).toFixed(2)+"deg");
          el.style.setProperty("--pop-scale",(1-edge*.115).toFixed(3));
          el.style.setProperty("--pop-y",(-q*18).toFixed(1)+"px");
          el.style.setProperty("--pop-z",(-edge*50).toFixed(1)+"px");
          el.setAttribute("data-pop-active","");
        }
      }
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const io=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{
      for(const e of entries){const el=e.target as HTMLElement;if(e.isIntersecting)visible.add(el);else{visible.delete(el);clear(el);}}
      schedule();
    },{rootMargin:"100px"});
    const scan=()=>{for(const el of all){if(!el.isConnected){io?.unobserve(el);all.delete(el);visible.delete(el);}}document.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(all.has(el))return;all.add(el);if(io)io.observe(el);else visible.add(el);});schedule();};
    scan();
    const mo=new MutationObserver(scan);mo.observe(document.body,{childList:true,subtree:true});
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    media.addEventListener("change",schedule);
    return()=>{mo.disconnect();io?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);all.forEach(clear);};
  },[pathname]);
  return null;
}
