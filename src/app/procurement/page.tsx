import { ProjectImage } from "@/components/ProjectImage";
import { projectImageByFile } from "@/lib/project-images";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CredentialsShowcase } from "@/components/CredentialsShowcase";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";
import { localContentCertificate as cert, gcciMembership } from "@/lib/credentials";
import { pageLd, socialMetadata } from "@/lib/seo";
import { ProcurementForm } from "./ProcurementForm";

const title = "Procurement & Supplier Resource Centre | CDCS Inc.";
const description = "Evaluate CDCS for corporate facilities management and onshore industrial cleaning in Guyana. Verify credentials, review capabilities, request supplier documents or invite CDCS to an RFQ or tender.";
const trail = [{name:"Home",path:"/"},{name:"Procurement",path:"/procurement/"}];
export const metadata: Metadata = {
  title: {absolute:title}, description, alternates:{canonical:"/procurement/"},
  ...socialMetadata({title,description,path:"/procurement/"})
};
const jsonLd = pageLd({path:"/procurement/",name:title,description,trail});
const documents = [
  {title:"Facilities cleaning procurement checklist",detail:"Practical scope, scheduling, HSE and quality considerations when preparing a cleaning RFQ.",href:"/procurement/buyers-guide/",label:"Read buyer’s guide"},
  {title:"Local Content Certificate of Registration",detail:"Official certificate and verification details, including approved sectors and validity dates.",href:"/credentials/#official-certificate",label:"View certificate"},
  {title:"GCCI membership",detail:"Company membership details and official member-directory verification.",href:"/credentials/#gcci-membership",label:"View membership"},
  {title:"Corporate capability profile",detail:"A public, printable overview of our service divisions and supplier information.",href:"/procurement/capability-profile/",label:"View capability profile"},
  {title:"Project experience",detail:"Published case studies and authentic photographs of CDCS work.",href:"/projects/",label:"Review project experience"},
  {title:"Health, safety & quality",detail:"Overview of our operating approach and scope-specific controls.",href:"/hse-quality/",label:"View operating standards"},
];
const restricted = ["Full company profile and approved policy statements","Detailed equipment register and workforce capability information","Corporate registration and tax/NIS compliance documents","Client references, subject to permission","Insurance documentation applicable to the proposed contract","Financial statements and banking information, subject to authorized verification"];
export default function ProcurementPage(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
    <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
      <div className="container-page relative"><div className="grid gap-8 lg:grid-cols-2 lg:items-center"><div>
        <Breadcrumbs trail={trail}/>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-accent-400">Corporate supplier resources · Guyana</p>
        <h1 className="max-w-3xl text-pretty text-4xl font-semibold leading-tight text-white sm:text-5xl">Procurement Resource Centre</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">A dedicated point of access for procurement officers, facility managers and contractors evaluating CDCS for soft facilities management and onshore industrial cleaning services.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href="#procurement-enquiry" variant="accent" size="lg">Invite CDCS to an RFQ</Button><Button href="/procurement/capability-profile/" variant="outline" size="lg">View Capability Profile</Button></div>
      </div><figure><div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10"><ProjectImage image={projectImageByFile("cdcs-team-commercial-cleaning-equipment")} priority sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover"/></div><figcaption className="mt-2 text-xs text-slate-300">{projectImageByFile("cdcs-team-commercial-cleaning-equipment").caption}</figcaption></figure>
      </div></div>
    </section>
    <section className="border-b border-slate-200 bg-slate-50 py-12"><div className="container-page"><CredentialsShowcase/></div></section>
    <section className="bg-white py-16 sm:py-24"><div className="container-page">
      <SectionHeading eyebrow="Public resources" title="Supplier Evaluation & Verification" description="Use the public resources below to review our company, experience and registered capabilities."/>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{documents.map(d=><article key={d.title} className="flex flex-col rounded-xl border border-slate-200 p-6"><h3 className="font-heading text-xl font-semibold text-navy-900">{d.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{d.detail}</p><Link href={d.href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-600 hover:underline">{d.label} →</Link></article>)}</div>
      <div className="mt-8 flex flex-wrap gap-3"><a href="/documents/cdcs-public-capability-profile.pdf" download className="inline-flex min-h-12 items-center rounded-md bg-navy-900 px-5 py-3 font-semibold text-white hover:bg-navy-800">Download capability profile (PDF)</a><a href="/documents/cdcs-public-hse-quality-overview.pdf" download className="inline-flex min-h-12 items-center rounded-md border-2 border-navy-900 px-5 py-3 font-semibold text-navy-900">Download HSE &amp; quality overview (PDF)</a></div><div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700"><strong>Independent verification:</strong> <a className="font-semibold text-brand-600 underline" href={cert.verifyUrl} target="_blank" rel="noreferrer">Local Content Register</a> · <a className="font-semibold text-brand-600 underline" href={gcciMembership.listingUrl} target="_blank" rel="noreferrer">GCCI directory</a>. Registration and membership do not constitute operator approval, prequalification, endorsement or contract award.</div>
    </div></section>
    <section className="bg-slate-50 py-16 sm:py-20"><div className="container-page grid gap-8 lg:grid-cols-2">
      <div><SectionHeading eyebrow="Controlled disclosure" title="Documents Available by Request" description="Tell us which documents are required for your supplier assessment. Release is subject to relevance, availability, validity and management approval."/><ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700">{restricted.map(d=><li key={d} className="border-b border-slate-200 pb-3">{d}</li>)}</ul></div>
      <div className="rounded-xl bg-navy-900 p-7 text-white"><h3 className="font-heading text-2xl font-semibold">Our procurement engagement process</h3><ol className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200">{["Share the procurement reference, scope and deadline.","Confirm the service requirements and eligibility criteria.","Arrange a site assessment if required.","Exchange applicable supplier documents through an agreed channel.","Submit a tailored proposal for evaluation."].map((s,i)=><li key={s} className="flex gap-3"><span className="font-bold text-accent-400">{String(i+1).padStart(2,"0")}</span>{s}</li>)}</ol></div>
    </div></section>
    <section id="procurement-enquiry" className="scroll-mt-32 bg-white py-16 sm:py-24"><div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div><SectionHeading eyebrow="Corporate enquiries" title="Invite CDCS to Participate" description="Send a non-confidential enquiry for RFQs, RFPs, RFIs, tenders, prequalification or document requests."/><p className="mt-5 text-sm leading-relaxed text-slate-600">Do not enter confidential bid documents, bank information or personal records. Arrange a suitable document exchange channel with our team.</p><a className="mt-6 block font-semibold text-brand-600 hover:underline" href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a><a className="mt-3 block font-semibold text-brand-600 hover:underline" href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a></div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"><ProcurementForm/></div>
    </div></section>
  </>;
}
