"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ProjectImage } from "@/components/ProjectImage";
import type { ProjectImage as Photo } from "@/lib/project-images";

export function DimensionalCarousel({slides}:{slides:{image:Photo;label:string;href:string}[]}){
  const [active,setActive]=useState(0);
  const [drag,setDrag]=useState(0);
  const start=useRef<{x:number;y:number;id:number}|null>(null);
  const suppressClick=useRef(false);
  const step=(n:number)=>setActive(i=>(i+n+slides.length)%slides.length);
  const finish=(x:number,y:number)=>{
    const from=start.current;start.current=null;setDrag(0);
    if(!from)return;
    const dx=x-from.x,dy=y-from.y;
    if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)*1.2){suppressClick.current=true;step(dx<0?1:-1);}
  };
  return <div data-dimensional-hero data-touch-3d className="depth-hero-scene orbit-showcase" aria-label="Interactive CDCS project showcase">
    <div className="depth-hero-orbit" aria-hidden/>
    <div className="orbit-eyebrow"><span className="depth-status-dot" aria-hidden/> 3D PROJECT EXPERIENCE <span>SWIPE TO ROTATE</span></div>
    <div data-depth-scene data-immersive-scroll className="orbit-stage" aria-label="Swipe or use the arrow buttons to rotate project photos"
      onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;suppressClick.current=false;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};}}
      onPointerMove={e=>{const p=start.current;if(!p||p.id!==e.pointerId)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.2){if(!e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);setDrag(Math.max(-42,Math.min(42,dx/3)));}}}
      onPointerUp={e=>{if(start.current?.id===e.pointerId)finish(e.clientX,e.clientY);}}
      onPointerCancel={()=>{start.current=null;setDrag(0);}}
      onPointerLeave={e=>{if(e.pointerType==="mouse"&&start.current){start.current=null;setDrag(0);}}}
      onClickCapture={e=>{if(suppressClick.current&&e.detail!==0){e.preventDefault();e.stopPropagation();suppressClick.current=false;}}}
      onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();step(e.key==="ArrowLeft"?-1:1);}}}
    >
      <div className="orbit-scene" style={{"--orbit-drag":drag+"deg"} as React.CSSProperties}>
        {slides.map((slide,i)=>{
          const relative=(i-active+slides.length)%slides.length;
          const slot=relative===0?"front":relative===1?"right":"left";
          return <button key={slide.href} type="button" data-orbit-slot={slot} aria-label={"Show "+slide.label} aria-pressed={i===active} className="orbit-card depth-photo-frame" onClick={()=>setActive(i)}>
            <span className="orbit-photo"><ProjectImage image={slide.image} priority={i===0} sizes="(min-width:1280px) 460px, (min-width:1024px) 38vw, 72vw" className="h-full w-full object-cover"/></span>
            <span className="orbit-card-label">{slide.label}</span>
          </button>;
        })}
      </div>
    </div>
    <div className="orbit-controls">
      <button type="button" aria-label="Previous project" onClick={()=>step(-1)}>←</button>
      <div className="min-w-0 flex-1 text-center"><p className="text-xs font-semibold text-slate-300" aria-live="polite">{active+1} / {slides.length} · {slides[active].label}</p><div className="mt-2 flex justify-center gap-2">{slides.map((slide,i)=><button type="button" key={slide.href} aria-label={"Show "+slide.label} aria-pressed={i===active} className="orbit-dot" onClick={()=>setActive(i)}/>)}</div></div>
      <button type="button" aria-label="Next project" onClick={()=>step(1)}>→</button>
    </div>
    <p className="mt-2 text-center text-xs text-slate-300">Swipe or tap the side photos to rotate. Scroll to see the depth effect.</p>
    <Link href={slides[active].href} className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-bold text-accent-400 hover:underline">Explore this service <span aria-hidden>↗</span></Link>
  </div>;
}
