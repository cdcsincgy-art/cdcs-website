"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp=(value:number,min=0,max=1)=>Math.max(min,Math.min(max,value));
const depthSelector="[data-depth-scene], [data-depth-scroll], [data-pop-scroll], [data-scroll-story]";
const textSelector="h1,h2,h3,h4,p";
const excluded="form,button,dialog,nav,summary,[role=alert],[role=status],[aria-live],[aria-hidden=true],.orbit-showcase,.story-sticky,.sr-only";

/** One motion coordinator. Batch geometry reads before style writes; animate
 * text on intersection rather than recomputing each word on every scroll.
 * Story work stops outside its viewport. No React updates in scroll frames. */
export function DepthScroll(){
  const pathname=usePathname();
  useEffect(()=>{
    const main=document.getElementById("main-content");
    if(!main)return;
    const media=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobile=window.matchMedia("(max-width: 1023px)");
    const depth=new Set<HTMLElement>(), visible=new Set<HTMLElement>(), text=new Set<HTMLElement>();
    const stories=new Map<HTMLElement,{steps:HTMLElement[];panels:HTMLElement[]}>();
    const cache=new WeakMap<HTMLElement,Map<string,string>>();
    let frame=0,scanPending=false;
    const write=(el:HTMLElement,name:string,value:string)=>{
      let values=cache.get(el);if(!values){values=new Map();cache.set(el,values);}
      if(values.get(name)===value)return;
      values.set(name,value);
      if(name.startsWith("--")||name==="z-index")el.style.setProperty(name,value);
      else el.setAttribute(name,value);
    };
    const clear=(el:HTMLElement)=>{
      for(const name of ["--depth-scroll-y","--depth-scroll-angle","--pop-angle","--pop-scale","--pop-y","--pop-z"])el.style.removeProperty(name);
      el.removeAttribute("data-pop-active");cache.delete(el);
    };
    const clearStory=(el:HTMLElement)=>{
      el.removeAttribute("data-story-ready");el.removeAttribute("data-story-active");cache.delete(el);
      stories.get(el)?.panels.forEach(panel=>{panel.removeAttribute("style");cache.delete(panel);});
    };
    const paint=()=>{
      frame=0;
      if(!media.matches)return;
      const h=window.innerHeight||1;
      // Read every visible box before touching styles. Ignore nested image
      // parallax on phones: its parent card already has depth motion.
      const measurements=Array.from(visible).filter(el=>el.isConnected).flatMap<{el:HTMLElement;rect:DOMRect|null;progress:number}>(el=>{
        const story=stories.get(el);
        if(story&&story.steps.length>=2){
          const a=story.steps[0].getBoundingClientRect(),b=story.steps[story.steps.length-1].getBoundingClientRect();
          const start=a.top+a.height/2,end=b.top+b.height/2;
          const progress=clamp((h*(mobile.matches?.70:.53)-start)/Math.max(1,end-start)*(story.steps.length-1),0,story.steps.length-1);
          return [{el,rect:null,progress}];
        }
        if(story||mobile.matches&&el.hasAttribute("data-depth-scroll")&&el.closest("[data-pop-scroll]"))return [];
        return [{el,rect:el.getBoundingClientRect(),progress:0}];
      });
      for(const {el,rect,progress} of measurements){
        if(!rect){
          const story=stories.get(el);if(!story)continue;
          write(el,"data-story-active",String(Math.round(progress)));
          story.panels.forEach((panel,i)=>{
            const d=i-progress,dist=Math.abs(d);
            write(panel,"--story-x",(d*64).toFixed(1)+"%");
            write(panel,"--story-y",(d*12).toFixed(1)+"%");
            write(panel,"--story-z",(-dist*100).toFixed(0)+"px");
            write(panel,"--story-angle",(-d*48).toFixed(1)+"deg");
            write(panel,"--story-roll",(-d*8).toFixed(1)+"deg");
            write(panel,"--story-scale",(1-Math.min(dist,2)*.14).toFixed(3));
            write(panel,"--story-visibility",Math.max(0,1-dist*.75).toFixed(2));
            write(panel,"z-index",String(10-Math.round(dist*4)));
          });
          continue;
        }
        if(rect.height<=0)continue;
        const p=clamp((h/2-(rect.top+rect.height/2))/(h/2+rect.height/2),-1,1);
        if(el.hasAttribute("data-depth-scroll"))write(el,"--depth-scroll-y",(p*Math.min(24,rect.height*.065)).toFixed(1)+"px");
        if(el.hasAttribute("data-depth-scene"))write(el,"--depth-scroll-angle",(p*25).toFixed(1)+"deg");
        if(el.hasAttribute("data-pop-scroll")){
          const q=clamp((h*.53-(rect.top+rect.height/2))/(h*.48+rect.height*.25),-1,1),edge=Math.abs(q);
          write(el,"--pop-angle",(-q*(mobile.matches?12:18)).toFixed(1)+"deg");
          write(el,"--pop-scale",(1-edge*.115).toFixed(3));
          write(el,"--pop-y",(-q*18).toFixed(1)+"px");
          write(el,"--pop-z",(-edge*50).toFixed(1)+"px");
          write(el,"data-pop-active","");
        }
      }
    };
    const schedule=()=>{if(!frame&&media.matches&&visible.size)frame=requestAnimationFrame(paint);};
    const supported=typeof IntersectionObserver!=="undefined";
    const depthObserver=supported?new IntersectionObserver(entries=>{
      for(const entry of entries){const el=entry.target as HTMLElement;if(entry.isIntersecting)visible.add(el);else{visible.delete(el);if(!stories.has(el))clear(el);}}
      schedule();
    },{rootMargin:"100px"}):null;
    const textObserver=supported?new IntersectionObserver(entries=>{
      for(const entry of entries){const el=entry.target as HTMLElement;
        if(!media.matches){el.removeAttribute("data-kinetic-active");continue;}
        if(entry.isIntersecting)el.setAttribute("data-kinetic-active","");
        else el.removeAttribute("data-kinetic-active");
      }
    },{rootMargin:"0px 0px -9% 0px",threshold:0}):null;
    const scan=()=>{
      scanPending=false;
      for(const el of depth){if(!el.isConnected){depthObserver?.unobserve(el);depth.delete(el);visible.delete(el);stories.delete(el);}}
      for(const el of text){if(!el.isConnected){textObserver?.unobserve(el);text.delete(el);}}
      main.querySelectorAll<HTMLElement>(depthSelector).forEach(el=>{
        if(depth.has(el))return;depth.add(el);
        if(el.hasAttribute("data-scroll-story")){
          stories.set(el,{steps:Array.from(el.querySelectorAll<HTMLElement>("[data-story-step]")),panels:Array.from(el.querySelectorAll<HTMLElement>("[data-story-panel]"))});
          if(media.matches&&supported){el.setAttribute("data-story-ready","");el.setAttribute("data-story-active","0");}
        }
        depthObserver?.observe(el);
      });
      main.querySelectorAll<HTMLElement>(textSelector).forEach(el=>{
        if(text.has(el)||el.closest(excluded))return;
        if(el.tagName==="P"&&(el.textContent?.trim().length??0)<25)return;
        text.add(el);textObserver?.observe(el);
      });
      schedule();
    };
    const rescan=()=>{if(scanPending)return;scanPending=true;queueMicrotask(()=>{if(scanPending)scan();});};
    const change=()=>{
      if(!media.matches){
        if(frame)cancelAnimationFrame(frame);frame=0;
        depth.forEach(clear);stories.forEach((_,el)=>clearStory(el));text.forEach(el=>el.removeAttribute("data-kinetic-active"));
      }else{
        stories.forEach((_,el)=>{if(supported)el.setAttribute("data-story-ready","");});
        text.forEach(el=>{textObserver?.unobserve(el);textObserver?.observe(el);});
        schedule();
      }
    };
    scan();
    const mo=new MutationObserver(rescan);mo.observe(main,{childList:true,subtree:true});
    window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});
    media.addEventListener("change",change);
    return()=>{scanPending=false;mo.disconnect();depthObserver?.disconnect();textObserver?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",change);if(frame)cancelAnimationFrame(frame);depth.forEach(clear);stories.forEach((_,el)=>clearStory(el));text.forEach(el=>el.removeAttribute("data-kinetic-active"));};
  },[pathname]);
  return null;
}
