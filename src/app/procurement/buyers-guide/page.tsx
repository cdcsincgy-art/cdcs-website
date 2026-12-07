import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABanner } from "@/components/CTABanner";
import { pageLd,socialMetadata } from "@/lib/seo";
const path="/procurement/buyers-guide/";
const title="Facilities Cleaning Procurement Checklist in Guyana | CDCS Inc.";
const description="A practical checklist for preparing an institutional cleaning RFQ: scope, frequency, staffing, HSE, quality checks and vendor documentation.";
const trail=[{name:"Home",path:"/"},{name:"Procurement",path:"/procurement/"},{name:"Buyer's guide",path}];
export const metadata:Metadata={title:{absolute:title},description,alternates:{canonical:path},...socialMetadata({title,description,path})};
const ld=pageLd({path,name:title,description,trail});
const sections=[
 {title:"Define the scope",text:"Identify the sites, floor areas, rooms, surfaces, equipment and exclusions. Separate daily tasks from periodic specialist work. Include site photos or measurements only through an authorized channel."},
 {title:"Set the service schedule",text:"Specify operating hours, required frequency, permitted access windows and mobilization date. For grounds and fleet work, align schedules with site activity and dispatch."},
 {title:"Confirm resources and responsibilities",text:"Clarify who provides water, power, supplies, equipment, storage and waste disposal. Ask bidders to explain staffing, supervision and contingency arrangements for the proposed scope."},
 {title:"Specify HSE requirements",text:"Identify relevant site inductions, permits, PPE, environmental controls and risk assessment requirements. Define the boundaries of the work, especially for industrial locations."},
 {title:"Measure quality and performance",text:"Set inspection responsibilities, reporting frequency, acceptance criteria, service issue escalation and corrective action expectations."},
 {title:"Request appropriate supplier evidence",text:"Ask for relevant company credentials, references, applicable insurance and compliance information. Evaluate the documentation against your own procurement rules; do not treat a registration as a contract award or certification."},
 {title:"Compare proposals on a consistent basis",text:"Request itemized scope, recurring and one-time costs, exclusions, payment terms, contract duration and mobilization assumptions. Evaluate delivery capability and total cost alongside price."}
];
export default function BuyersGuide(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
<section className="bg-navy-950 py-16 sm:py-20"><div className="container-page"><Breadcrumbs trail={trail}/><p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Procurement guide</p><h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl">Facilities Cleaning Procurement Checklist</h1><p className="mt-5 max-w-2xl text-lg text-slate-300">A practical starting point for facility managers and procurement officers preparing a scope or request for quotation in Guyana.</p></div></section>
<section className="bg-white py-16"><div className="container-page"><div className="max-w-3xl space-y-7">{sections.map((s,i)=><article key={s.title} className="border-b border-slate-200 pb-6"><p className="text-xs font-bold uppercase tracking-widest text-brand-600">Step {i+1}</p><h2 className="mt-2 font-heading text-2xl font-semibold text-navy-900">{s.title}</h2><p className="mt-3 leading-relaxed text-slate-700">{s.text}</p></article>)}<p className="text-sm text-slate-600">Adapt this checklist to your own procurement rules and site-specific requirements. It is a planning aid, not legal or regulatory advice.</p><Link href="/procurement/capability-profile/" className="font-semibold text-brand-600 underline">Review the CDCS capability profile</Link></div></div></section>
<CTABanner title="Have a Scope Ready?" description="Send the non-confidential details and deadline to our procurement enquiry channel." primaryHref="/procurement/#procurement-enquiry" primaryLabel="Invite CDCS to an RFQ"/>
</>;}
