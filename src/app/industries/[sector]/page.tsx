import { VisualProjectStrip } from "@/components/gallery/VisualProjectStrip";
import { ProjectImage } from "@/components/ProjectImage";
import { projectImageByFile } from "@/lib/project-images";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { CTABanner } from "@/components/CTABanner";
import { getIndustry } from "@/lib/content-data";
import { sectorCapabilities } from "@/lib/sector-capabilities";
import { getServiceBySlug } from "@/lib/services-data";
import { publishedProjects } from "@/lib/projects-data";
import { pageLd, socialMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
const sectorPhotos: Record<string,string[]> = {
"corporate-offices":["commercial-cleaning-facility-interior","commercial-carpet-rotary-machine","sofa-upholstery-cleaning-on-site"],
"government-public-sector":["commercial-cleaning-staircase","commercial-carpet-large-area-machine","janitorial-restroom-cleaning"],
"hospitality":["hospitality-corridor-patterned-carpet","hospitality-carpet-corridor-equipment","sofa-upholstery-cleaning-on-site"],
"logistics-transport":["commercial-truck-yard-cleaning","commercial-truck-flatbed-cleaning","fleet-washing-truck-covered-in-foam"],
"construction":["commercial-window-cleaning-glass-facade","commercial-cleaning-facility-interior","pressure-washing-concrete-surface-cleaner"],
"industrial-facilities":["fleet-washing-equipment-yard","commercial-truck-flatbed-cleaning","heavy-equipment-excavator-cab-cleaning"]};
type Props={params:Promise<{sector:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return sectorCapabilities.map(s=>({sector:s.slug}));}
function getSector(slug:string){const info=sectorCapabilities.find(s=>s.slug===slug);const industry=info&&getIndustry(info.id);return info&&industry?{info,industry}:null;}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {sector}=await params;const data=getSector(sector);if(!data)notFound();const {info,industry}=data;const path="/industries/"+sector+"/";const title=info.title+" | "+siteConfig.brandName;return {title:{absolute:title},description:industry.description,alternates:{canonical:path},...socialMetadata({title,description:industry.description,path})};}
export default async function SectorPage({params}:Props){const {sector}=await params;const data=getSector(sector);if(!data)notFound();const {info,industry}=data;const path="/industries/"+sector+"/";const trail=[{name:"Home",path:"/"},{name:"Industries",path:"/industries/"},{name:industry.name,path}];const projects=publishedProjects.filter(p=>p.industryIds.includes(industry.id)&&p.serviceCategory!=="Mobile Vehicle Detailing");const services=industry.services.map(getServiceBySlug).filter(s=>s!==undefined);const photos=(sectorPhotos[sector]??sectorPhotos["corporate-offices"]).map(projectImageByFile);const jsonLd=pageLd({path,name:info.title+" | "+siteConfig.brandName,description:industry.description,trail});
return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
<section className="bg-navy-950 py-16 sm:py-24"><div className="container-page grid items-center gap-8 lg:grid-cols-2"><div><Breadcrumbs trail={trail}/><p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Industry solutions · Guyana</p><h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl">{info.title}</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{industry.description}</p><Link href="/procurement/#procurement-enquiry" className="mt-6 inline-flex min-h-12 items-center rounded-md bg-accent-500 px-5 font-bold text-navy-950">Request a Corporate Proposal</Link></div><div className="aspect-[4/3] overflow-hidden rounded-2xl hero-media-in" data-depth-scroll data-scroll-image><ProjectImage image={photos[0]} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover"/></div></div></section>
<section className="bg-slate-50 py-10 sm:py-14"><div className="container-page"><VisualProjectStrip images={photos} title="Related CDCS service photographs"/><p className="mt-2 text-xs text-slate-600">Examples of related service methods, not a claim of work for a specific client or sector.</p></div></section>
<section className="bg-white py-16"><div className="container-page grid gap-10 lg:grid-cols-2"><div><SectionHeading eyebrow="Service programme" title="Plan the Right Scope" description={info.programme}/><h3 className="mt-6 font-semibold text-navy-900">Related services</h3><ul className="mt-4 space-y-3">{services.map(s=><li key={s.slug}><Link className="font-semibold text-brand-600 underline" href={"/services/"+s.slug+"/"}>{s.title}</Link></li>)}</ul></div><div className="rounded-xl border border-slate-200 bg-slate-50 p-7"><h2 className="font-heading text-2xl font-semibold text-navy-900">Information for your proposal</h2><ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700">{info.requirements.map(r=><li key={r}>{r}</li>)}</ul><p className="mt-6 text-sm text-slate-600">Service capacity, personnel and mobilization are confirmed against the final scope.</p><Link href="/procurement/" className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-600 underline">Review procurement resources</Link></div></div></section>
{projects.length>0&&<section className="bg-slate-50 py-16"><div className="container-page"><SectionHeading eyebrow="Documented experience" title="Relevant Published Work" description="Examples of related CDCS work. These do not imply a contract with any particular organization."/><div className="mt-8 grid gap-6 sm:grid-cols-2">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section>}
<CTABanner title="Discuss Your Operational Requirements" description="Send your site information, service scope and procurement deadline for review." primaryHref="/procurement/#procurement-enquiry" primaryLabel="Request a Corporate Proposal"/>
</>;}
