import Link from "next/link";
import { ProjectImage } from "@/components/ProjectImage";
import { homepageHeroImage, projectImageByFile } from "@/lib/project-images";

const tiles = [
  {image:projectImageByFile("commercial-carpet-large-area-machine"),label:"Commercial carpet care",href:"/services/carpet-cleaning/"},
  {image:projectImageByFile("fleet-washing-truck-covered-in-foam"),label:"Fleet & equipment washing",href:"/services/fleet-washing/"},
];
/** Genuine project imagery assembled as a dimensional composition, not a
 * simulated rendering of equipment or a claim of a particular client. */
export function DimensionalHero(){
  return <div data-dimensional-hero className="depth-hero-scene">
    <div className="depth-hero-orbit" aria-hidden/>
    <div data-depth-tilt className="depth-hero-core depth-photo-frame">
      <div className="overflow-hidden rounded-xl">
        <ProjectImage image={homepageHeroImage} priority sizes="(min-width:1280px) 560px, (min-width:1024px) 45vw, 90vw" className="w-full object-cover"/>
      </div>
      <div className="depth-hero-caption"><span className="depth-status-dot" aria-hidden/>CDCS in operation<span className="ml-auto text-[10px] uppercase tracking-widest text-slate-300">Guyana</span></div>
    </div>
    <div className="depth-hero-tiles">
      {tiles.map((tile,i)=><Link key={tile.href} href={tile.href} data-depth-tilt className={"depth-hero-tile depth-panel depth-hero-tile-"+i}>
        <div className="aspect-[16/10] overflow-hidden rounded-lg"><ProjectImage image={tile.image} sizes="(min-width:1024px) 200px, 40vw" className="h-full w-full object-cover"/></div>
        <span className="block px-2 py-2 text-xs font-semibold text-white">{tile.label} <span aria-hidden className="text-accent-400">↗</span></span>
      </Link>)}
    </div>
    <div className="depth-hero-tag" aria-hidden>REAL PROJECTS <span> / </span> PROFESSIONAL EQUIPMENT</div>
  </div>;
}
