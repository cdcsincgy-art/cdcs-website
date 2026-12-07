import { ProjectImage } from "@/components/ProjectImage";
import { projectImageByFile } from "@/lib/project-images";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { pageLd,socialMetadata } from "@/lib/seo";
const title="Health, Safety, Environment & Quality | CDCS Inc.";
const description="Review the CDCS approach to task safety, environmental controls, supervision and quality management for facilities and onshore cleaning work.";
const path="/hse-quality/";
const trail=[{name:"Home",path:"/"},{name:"HSE & Quality",path}];
export const metadata:Metadata={title:{absolute:title},description,alternates:{canonical:path},...socialMetadata({title,description,path})};
const jsonLd=pageLd({path,name:title,description,trail});
const controls=[
 {title:"Health & safety",items:["Identify hazards and agree site rules before work.","Plan appropriate PPE, safe equipment use and task-specific controls.","Escalate unsafe conditions and stop work when it cannot be performed safely."]},
 {title:"Environmental management",items:["Agree cleaning product use and handling for the site.","Plan wastewater, waste and spill controls appropriate to the work.","Confirm disposal arrangements and client environmental requirements before mobilization."]},
 {title:"Quality management",items:["Agree service scope and acceptance criteria.","Coordinate supervised delivery and inspection against the agreed scope.","Record and address service issues through the agreed client reporting process."]},
 {title:"Personnel & competency",items:["Confirm task requirements and appropriate personnel before assignment.","Brief teams on site rules, safe working methods and expected standards.","Agree contract-specific training, induction and reporting requirements."]}
];
export default function HseQualityPage(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
<section className="bg-navy-950 py-16 sm:py-20"><div className="container-page"><div className="grid gap-8 lg:grid-cols-2 lg:items-center"><div><Breadcrumbs trail={trail}/><p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Operating standards</p><h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl">Health, Safety, Environment &amp; Quality</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">A structured approach to planning, supervision and quality checks for commercial facility services and onshore industrial cleaning.</p></div><figure><div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10"><ProjectImage image={projectImageByFile("hospitality-carpet-corridor-equipment")} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover"/></div><figcaption className="mt-2 text-xs text-slate-300">{projectImageByFile("hospitality-carpet-corridor-equipment").caption}</figcaption></figure></div></div></section>
<section className="bg-white py-16 sm:py-20"><div className="container-page"><SectionHeading eyebrow="Operating approach" title="Controls for Accountable Service Delivery" description="The following describes our operating approach. Detailed contract controls are agreed according to the site, hazards, equipment and client requirements."/><div className="mt-8 grid gap-5 sm:grid-cols-2">{controls.map(c=><article key={c.title} className="rounded-xl border border-slate-200 p-6"><h3 className="font-heading text-2xl font-semibold text-navy-900">{c.title}</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700">{c.items.map(i=><li key={i}>{i}</li>)}</ul></article>)}</div><p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-600">This page is a public operating overview, not an ISO certification, signed policy or claim of client approval. Contract-specific policies, risk assessments, method statements and training records are subject to review and authorized disclosure.</p></div></section>
<section className="bg-slate-50 py-10"><div className="container-page"><a href="/documents/cdcs-public-hse-quality-overview.pdf" download className="inline-flex min-h-12 items-center rounded-md bg-navy-900 px-5 py-3 font-semibold text-white">Download public HSE &amp; quality overview (PDF)</a><p className="mt-3 text-sm text-slate-600">Public summary only. Request applicable signed policies through the procurement centre.</p></div></section><CTABanner title="Request HSE and Quality Documentation" description="Share your procurement reference and document requirements so we can review the appropriate information for your scope." primaryHref="/procurement/#procurement-enquiry" primaryLabel="Request Documentation"/>
</>;}
