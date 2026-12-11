import { KineticWords } from "@/components/ui/KineticWords";
import Link from "next/link";
import { ProjectImage } from "@/components/ProjectImage";
import { homepageHeroImage, projectImageByFile } from "@/lib/project-images";
import { ScrollStoryMotion } from "@/components/motion/ScrollStoryMotion";

const chapters=[
  {title:"Facilities that perform.",category:"01 / FACILITIES MANAGEMENT",image:homepageHeroImage,description:"Scheduled janitorial and facility cleaning programmes for commercial buildings, institutions and corporate workplaces.",href:"/services/commercial-facility-cleaning/"},
  {title:"Keep industry moving.",category:"02 / INDUSTRIAL & FLEET",image:projectImageByFile("fleet-washing-truck-covered-in-foam"),description:"On-site washing of commercial fleets, heavy equipment and industrial operating areas, with scope and scheduling agreed in advance.",href:"/services/fleet-washing/"},
  {title:"Precision in every detail.",category:"03 / SPECIALIZED CLEANING",image:projectImageByFile("commercial-carpet-large-area-machine"),description:"Professional carpet, upholstery and specialized surface cleaning for demanding commercial environments.",href:"/services/carpet-cleaning/"},
];

export function ScrollStory(){
  return <section id="scroll-experience" data-scroll-story aria-labelledby="story-title" className="scroll-story bg-navy-950 text-white">
    <ScrollStoryMotion/>
    <div className="container-page story-intro">
      <p className="text-xs font-bold uppercase tracking-widest text-accent-400">CDCS in action</p>
      <h2 id="story-title" className="mt-3 font-heading text-3xl font-bold sm:text-5xl"><KineticWords text="Scroll through our capabilities."/></h2>
      <p className="mt-3 max-w-xl text-slate-300">Discover three areas of our work as you move down the page.</p>
      <span aria-hidden className="story-scroll-cue">↓ SCROLL TO EXPLORE</span>
    </div>
    <div className="container-page story-track">
      <div className="story-sticky" aria-hidden="true">
        <div className="story-viewport">
          <div className="story-grid"/>
          <div className="story-orbit"/>
          {chapters.map((chapter,i)=><div key={chapter.href} data-story-panel={i} className="story-panel">
            <ProjectImage image={{...chapter.image,alt:""}} sizes="(min-width:1024px) 600px, 85vw" className="h-full w-full object-cover"/>
            <span className="story-image-number">0{i+1}</span>
          </div>)}
          <div className="story-frame-label"><span>CDCS / GUYANA</span><span>REAL PROJECTS</span></div>
        </div>
        <div className="story-progress">{chapters.map((chapter,i)=><span key={chapter.href} data-story-indicator={i}/>)}</div>
      </div>
      <div className="story-chapters">
        {chapters.map((chapter,i)=><article key={chapter.href} data-story-step={i} className="story-step">
          <div className="story-step-inner">
            <p className="text-xs font-bold tracking-widest text-accent-400">{chapter.category}</p>
            <h3 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl"><KineticWords text={chapter.title}/></h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-200">{chapter.description}</p>
            <div className="story-static-photo"><ProjectImage image={chapter.image} sizes="85vw" className="w-full rounded-xl object-cover"/></div>
            <Link href={chapter.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-400 hover:underline">Explore capability <span aria-hidden>↗</span></Link>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
