"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Reversible scroll-based typography. Only near-viewport text is updated.
 * Exclude interactive controls, forms, and text in the rotating photo stage. */
export function KineticTypography(){
  const pathname=usePathname();
  useEffect(()=>{
    const main=document.getElementById("main-content");
    if(!main)return;
    const media=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const selector="h1,h2,h3,h4,p";
    const excluded="form,button,dialog,nav,summary,[role=alert],[role=status],[aria-live],[aria-hidden=true],.orbit-showcase,.story-sticky,.sr-only";
    const all=new Set<HTMLElement>(),visible=new Set<HTMLElement>();
    let frame=0;
    const clear=(el:HTMLElement)=>{el.removeAttribute("data-kinetic-active");for(const name of ["--text-progress","--text-shift","--text-opacity","--text-scale","--text-angle"])el.style.removeProperty(name);};
    const clamp=(x:number)=>Math.max(0,Math.min(1,x));
    const paint=()=>{
      frame=0;
      if(!media.matches){all.forEach(clear);return;}
      const h=window.innerHeight||1;
      const readings=Array.from(visible).filter(el=>el.isConnected).map(el=>({el,rect:el.getBoundingClientRect()}));
      for(const {el,rect} of readings){
        const heading=/^H[1-4]$/.test(el.tagName);
        const prior=parseFloat(el.style.getPropertyValue("--text-shift"))||0;
        const top=rect.top-prior;
        const p=clamp((h*.99-top)/(h*.38));
        const exit=clamp((h*.12-(rect.bottom-prior))/(h*.25));
        const remaining=1-p;
        el.style.setProperty("--text-progress",p.toFixed(3));
        el.style.setProperty("--text-shift",(remaining*(heading?44:24)-exit*(heading?18:8)).toFixed(2)+"px");
        el.style.setProperty("--text-opacity",(1-remaining*(heading?.36:.22)-exit*.12).toFixed(3));
        el.style.setProperty("--text-scale",(1-remaining*(heading?.065:0)).toFixed(3));
        el.style.setProperty("--text-angle",(remaining*(heading?12:0)).toFixed(2)+"deg");
        el.setAttribute("data-kinetic-active","");
      }
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
    const io=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{
      for(const e of entries){const el=e.target as HTMLElement;if(e.isIntersecting)visible.add(el);else{visible.delete(el);clear(el);}}schedule();
    },{rootMargin:"120px"});
    const scan=()=>{
      for(const el of all){if(!el.isConnected){io?.unobserve(el);all.delete(el);visible.delete(el);}}
      main.querySelectorAll<HTMLElement>(selector).forEach(el=>{
        if(all.has(el)||el.closest(excluded)||el.textContent?.trim().length===0)return;
        all.add(el);if(io)io.observe(el);else visible.add(el);
      });schedule();
    };
    scan();
    const mo=new MutationObserver(scan);mo.observe(main,{childList:true,subtree:true});
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    media.addEventListener("change",schedule);
    return()=>{if(frame)cancelAnimationFrame(frame);mo.disconnect();io?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);all.forEach(clear);};
  },[pathname]);
  return null;
}
