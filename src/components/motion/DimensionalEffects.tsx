"use client";
import { useEffect } from "react";

/** One delegated pointer handler for the whole website. Touch and reduced
 * motion visitors get static dimensional surfaces, never forced tilt. */
export function DimensionalEffects() {
  useEffect(()=>{
    const media=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let surface:HTMLElement|null=null;
    let frame=0;
    let x=0,y=0;
    const reset=()=>{
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      if(surface){
        surface.removeAttribute("data-depth-active");
        surface.style.removeProperty("--depth-rx");
        surface.style.removeProperty("--depth-ry");
        surface.style.removeProperty("--depth-x");
        surface.style.removeProperty("--depth-y");
      }
      surface=null;
    };
    const paint=()=>{
      frame=0;
      if(!surface?.isConnected){reset();return;}
      const r=surface.getBoundingClientRect();
      if(r.width<1||r.height<1)return;
      const px=Math.max(-1,Math.min(1,(x-r.left)/r.width*2-1));
      const py=Math.max(-1,Math.min(1,(y-r.top)/r.height*2-1));
      surface.style.setProperty("--depth-rx",(-py*5).toFixed(2)+"deg");
      surface.style.setProperty("--depth-ry",(px*5).toFixed(2)+"deg");
      surface.style.setProperty("--depth-x",((px+1)*50).toFixed(1)+"%");
      surface.style.setProperty("--depth-y",((py+1)*50).toFixed(1)+"%");
      surface.setAttribute("data-depth-active","");
    };
    const move=(e:PointerEvent)=>{
      if(!media.matches||e.pointerType!=="mouse"||e.buttons){reset();return;}
      const next=e.target instanceof Element?e.target.closest<HTMLElement>("[data-depth-tilt]"):null;
      if(next!==surface){reset();surface=next;}
      if(!surface)return;
      x=e.clientX;y=e.clientY;
      if(!frame)frame=requestAnimationFrame(paint);
    };
    document.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("pointerdown",reset,{passive:true});
    document.documentElement.addEventListener("pointerleave",reset);
    window.addEventListener("blur",reset);
    window.addEventListener("scroll",reset,{passive:true});
    media.addEventListener("change",reset);
    return()=>{
      document.removeEventListener("pointermove",move);
      document.removeEventListener("pointerdown",reset);
      document.documentElement.removeEventListener("pointerleave",reset);
      window.removeEventListener("blur",reset);
      window.removeEventListener("scroll",reset);
      media.removeEventListener("change",reset);
      reset();
    };
  },[]);
  return null;
}
