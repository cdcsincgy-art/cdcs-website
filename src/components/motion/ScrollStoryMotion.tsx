"use client";
import { useEffect } from "react";

export function ScrollStoryMotion(){
  useEffect(()=>{
    const story=document.querySelector<HTMLElement>("[data-scroll-story]");
    if(!story)return;
    const media=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const steps=Array.from(story.querySelectorAll<HTMLElement>("[data-story-step]"));
    const panels=Array.from(story.querySelectorAll<HTMLElement>("[data-story-panel]"));
    let frame=0;
    const clear=()=>{
      story.removeAttribute("data-story-ready");story.removeAttribute("data-story-active");
      for(const panel of panels){panel.removeAttribute("style");}
    };
    const paint=()=>{
      frame=0;
      if(!media.matches||steps.length<2){clear();return;}
      story.setAttribute("data-story-ready","");
      const h=window.innerHeight||1;
      const first=steps[0].getBoundingClientRect(),last=steps[steps.length-1].getBoundingClientRect();
      const target=h*(window.innerWidth<1024?.70:.53);
      const start=first.top+first.height/2,end=last.top+last.height/2;
      const progress=Math.max(0,Math.min(steps.length-1,(target-start)/Math.max(1,end-start)*(steps.length-1)));
      story.setAttribute("data-story-active",String(Math.round(progress)));
      panels.forEach((panel,i)=>{
        const d=i-progress;
        panel.style.setProperty("--story-x",(d*64).toFixed(2)+"%");
        panel.style.setProperty("--story-y",(d*12).toFixed(2)+"%");
        panel.style.setProperty("--story-z",(-Math.abs(d)*100).toFixed(2)+"px");
        panel.style.setProperty("--story-angle",(-d*48).toFixed(2)+"deg");
        panel.style.setProperty("--story-roll",(-d*8).toFixed(2)+"deg");
        panel.style.setProperty("--story-scale",(1-Math.min(Math.abs(d),2)*.14).toFixed(3));
        panel.style.setProperty("--story-visibility",String(Math.max(0,1-Math.abs(d)*.75)));
        panel.style.zIndex=String(10-Math.round(Math.abs(d)*4));
      });
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    media.addEventListener("change",schedule);
    schedule();
    return()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);clear();};
  },[]);
  return null;
}
