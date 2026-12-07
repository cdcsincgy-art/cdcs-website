import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CapabilityDivisions } from "@/components/CapabilityDivisions";
import { siteConfig } from "@/lib/site-config";
import { localContentCertificate as cert, formatCredentialDate, gcciMembership } from "@/lib/credentials";
import { pageLd,socialMetadata } from "@/lib/seo";
const title="Corporate Capability Profile | CDCS Inc.";
const description="Public supplier capability overview for CDCS facilities services and industrial cleaning in Guyana.";
const path="/procurement/capability-profile/";
const trail=[{name:"Home",path:"/"},{name:"Procurement",path:"/procurement/"},{name:"Capability profile",path}];
export const metadata:Metadata={title:{absolute:title},description,alternates:{canonical:path},...socialMetadata({title,description,path})};
const jsonLd=pageLd({path,name:title,description,trail});
export default function CapabilityProfile(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
    <section className="bg-navy-950 py-16 text-white"><div className="container-page"><Breadcrumbs trail={trail}/><p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent-400">Public supplier profile</p><h1 className="text-4xl font-semibold sm:text-5xl">Corporate Capability Profile</h1><p className="mt-5 max-w-3xl text-lg text-slate-200">{siteConfig.companyName} — soft facilities management, onshore industrial cleaning and specialized cleaning services in Guyana.</p></div></section>
    <section className="bg-white py-12"><div className="container-page"><h2 className="font-heading text-3xl font-semibold text-navy-900">Company at a glance</h2><dl className="mt-6 grid gap-5 sm:grid-cols-2">{[{label:"Legal name",value:siteConfig.companyName},{label:"Operating since",value:siteConfig.foundingDate.slice(0,4)},{label:"Service location",value:siteConfig.location.display},{label:"Local Content certificate",value:cert.number},{label:"Certificate validity",value:formatCredentialDate(cert.validFrom)+" – "+formatCredentialDate(cert.validTo)},{label:"Registered sectors",value:cert.approvedSectors.join("; ")},{label:"Chamber membership",value:gcciMembership.label},{label:"Business contact",value:siteConfig.contact.email+" · "+siteConfig.contact.phoneDisplay}].map(f=><div key={f.label} className="border-b border-slate-200 pb-4"><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{f.label}</dt><dd className="mt-2 font-semibold text-navy-900">{f.value}</dd></div>)}</dl><p className="mt-6 text-sm text-slate-600">Scope, capacity, staffing, mobilization and contract-specific compliance are confirmed during procurement. See <Link href="/credentials/" className="font-semibold text-brand-600 underline">credentials</Link> for verification.</p></div></section>
    <CapabilityDivisions/>
    <section className="bg-white py-12"><div className="container-page"><h2 className="font-heading text-3xl font-semibold text-navy-900">Equipment and mobilization</h2><p className="mt-4 max-w-3xl text-slate-600">Our documented service methods use commercial pressure washing and rotary surface cleaning equipment, carpet and upholstery extraction tools and site cleaning equipment. The appropriate equipment, quantities, operators, transport and contingency arrangements are confirmed against the scope. Detailed equipment records are available for evaluation through controlled disclosure, subject to approval.</p></div></section>
    <section className="bg-white py-12"><div className="container-page"><h2 className="font-heading text-3xl font-semibold text-navy-900">Delivery & experience</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-700">Our service approach includes agreed scopes, supervised personnel, professional equipment, task-specific safety controls and quality checks. Published case studies illustrate completed work. Detailed staffing, equipment and reference information can be requested for a specific procurement exercise.</p><div className="mt-6 flex flex-wrap gap-3"><Button href="/projects/" variant="primary">Project experience</Button><Button href="/hse-quality/" variant="ghost">HSE & quality</Button><Button href="/procurement/#procurement-enquiry" variant="ghost">Request supplier documents</Button></div><p className="mt-6 text-sm text-slate-500">This public web profile is not a signed capability statement or a guarantee of eligibility. Use your browser print function to save a copy.</p></div></section>
  </>;
}
