"use client";
import { useEffect, useRef, useState } from "react";
import { ProjectImage } from "@/components/ProjectImage";
import type { ProjectImage as Photo } from "@/lib/project-images";

export function VisualProjectStrip({ images, title="See CDCS at work" }: { images: Photo[]; title?: string }) {
  const [active,setActive]=useState<number|null>(null);
  const [position,setPosition]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const strip=useRef<HTMLDivElement>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  const swipe=useRef<number|null>(null);
  const photo=active===null?null:images[active];
  useEffect(()=>{
    if(active!==null && dialog.current && !dialog.current.open) dialog.current.showModal();
  },[active]);
  const step=(n:number)=>setActive(i=>i===null?null:(i+n+images.length)%images.length);
  if(!images.length)return null;
  return <div data-visual-project-strip className="min-w-0">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="font-heading text-xl font-semibold">{title}</h3><p className="mt-1 text-sm opacity-80">Tap a photo to enlarge. Swipe to explore.</p></div>
      <div className="flex gap-2">
        {[-1,1].map(n=><button key={n} type="button" aria-label={n<0?"Scroll photos left":"Scroll photos right"} onClick={()=>{const el=strip.current;if(el)el.scrollBy({left:n*el.clientWidth*0.8,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}} className="flex h-11 w-11 items-center justify-center rounded-full border border-current font-bold focus-visible:outline focus-visible:outline-2">{n<0?"←":"→"}</button>)}
      </div>
    </div>
    <div ref={strip} onScroll={e=>{const el=e.currentTarget;const max=el.scrollWidth-el.clientWidth;setPosition(max>0?Math.min(1,Math.max(0,el.scrollLeft/max)):0);}} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-7 pt-2">
      {images.map((image,i)=><figure key={image.file} data-pop-scroll data-scroll-entry className="depth-panel w-[82%] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-300/40 bg-white text-navy-900 shadow-sm sm:w-[46%] lg:w-[31%]">
        <button type="button" aria-haspopup="dialog" aria-label={"Enlarge photo: "+image.caption} onClick={e=>{opener.current=e.currentTarget;setActive(i);}} className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2">
          <div data-depth-scroll={image.beforeAfter?undefined:""} className="aspect-[4/3] overflow-hidden"><ProjectImage image={image} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 82vw" className={"h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 "+(image.beforeAfter?"object-contain":"object-cover")}/></div>
          <span aria-hidden className="absolute right-3 top-3 rounded-full bg-navy-950/80 px-3 py-2 text-xs font-semibold text-white">Expand ↗</span>
        </button>
        <figcaption className="px-4 py-3 text-sm leading-snug text-slate-700">{image.beforeAfter?"Before / After · ":""}{image.caption}</figcaption>
      </figure>)}
    </div>
    <div aria-hidden className="mt-1 h-1 overflow-hidden rounded-full bg-slate-300"><div className="h-full w-1/4 rounded-full bg-accent-500" style={{transform:`translateX(${position*300}%)`}}/></div>
    <dialog ref={dialog} onClose={()=>{setActive(null);opener.current?.focus();}} onKeyDown={e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1);}} aria-label="CDCS project photo viewer" className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950 p-0 text-white">
      {photo&&<div className="flex h-full flex-col items-center justify-between gap-4 p-4" onPointerDown={e=>{swipe.current=e.pointerType==="touch"?e.clientX:null;}} onPointerUp={e=>{if(swipe.current!==null&&Math.abs(e.clientX-swipe.current)>50)step(e.clientX<swipe.current?1:-1);swipe.current=null;}}>
        <div className="flex w-full items-center justify-between"><span aria-live="polite">Photo {(active??0)+1} of {images.length}</span><button type="button" autoFocus onClick={()=>dialog.current?.close()} className="min-h-11 rounded-md border border-white/50 px-4">Close ×</button></div>
        <figure className="flex min-h-0 w-full flex-1 flex-col items-center justify-center"><ProjectImage image={photo} priority sizes="100vw" className="max-h-[calc(100dvh-14rem)] w-auto max-w-full object-contain"/><figcaption className="mt-3 text-center text-sm">{photo.caption}</figcaption></figure>
        <div className="flex gap-4 pb-6"><button type="button" aria-label="Previous photo" onClick={()=>step(-1)} className="h-12 w-12 rounded-full border border-white/50">←</button><button type="button" aria-label="Next photo" onClick={()=>step(1)} className="h-12 w-12 rounded-full border border-white/50">→</button></div>
      </div>}
    </dialog>
  </div>;
}
