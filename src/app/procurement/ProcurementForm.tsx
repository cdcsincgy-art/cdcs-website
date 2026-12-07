"use client";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const enquiryTypes = ["RFQ — Request for Quotation","RFP — Request for Proposal","RFI — Request for Information","Tender invitation","Supplier prequalification","Document request","Corporate site assessment","Other corporate enquiry"];
const fieldClass = "mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-navy-900 focus-visible:outline-2 focus-visible:outline-brand-600";
type Status = "idle" | "sending" | "accepted" | "email" | "error";
export function ProcurementForm(){
  const [status,setStatus] = useState<Status>("idle");
  const endpoint = siteConfig.quoteFormEndpoint;
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(status==="sending") return;
    const form=e.currentTarget;
    const data=new FormData(form);
    data.set("source","CDCS procurement centre");
    if(!endpoint){
      const message=Array.from(data.entries()).map(([key,value])=>key+": "+String(value)).join("\n");
      const subject="CDCS procurement enquiry — "+String(data.get("enquiryType"));
      window.location.href=siteConfig.contact.emailHref+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);
      setStatus("email");
      return;
    }
    setStatus("sending");
    try{
      const response=await fetch(endpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});
      const payload=await response.json().catch(()=>null) as {ok?:boolean;error?:string;errors?:unknown[]}|null;
      if(!response.ok || payload?.ok===false || payload?.error || payload?.errors?.length) throw new Error("Submission not accepted");
      trackEvent("generate_lead",{lead_type:"procurement",enquiry_type:String(data.get("enquiryType"))});
      setStatus("accepted");
      form.reset();
    }catch{setStatus("error");}
  }
  return <form onSubmit={submit} className="space-y-5">
    <p className="text-sm text-slate-600">{endpoint?"Submit your non-confidential enquiry to our team.":"This form prepares an email for you to review and send using your email app."}</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-semibold text-navy-900">Organization *<input name="organization" required maxLength={120} autoComplete="organization" className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Contact name *<input name="fullName" required maxLength={100} autoComplete="name" className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Business email *<input name="email" type="email" required maxLength={180} autoComplete="email" className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Phone<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Enquiry type *<select name="enquiryType" required defaultValue="" className={fieldClass}><option value="" disabled>Select type</option>{enquiryTypes.map(t=><option key={t}>{t}</option>)}</select></label>
      <label className="text-sm font-semibold text-navy-900">Procurement reference<input name="reference" maxLength={100} className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Submission deadline<input name="deadline" type="date" className={fieldClass}/></label>
      <label className="text-sm font-semibold text-navy-900">Site / region<input name="location" maxLength={120} className={fieldClass}/></label>
    </div>
    <label className="block text-sm font-semibold text-navy-900">Non-confidential scope and requirements *<textarea name="description" required rows={5} maxLength={2000} className={fieldClass}/></label>
    <p className="text-xs leading-relaxed text-slate-600">Your details are used to respond to this business enquiry. Do not submit confidential materials through this form.</p>
    <button type="submit" disabled={status==="sending"} className="min-h-12 w-full rounded-md bg-navy-900 px-5 py-3 font-semibold text-white hover:bg-navy-800 disabled:opacity-60">{status==="sending"?"Submitting…":endpoint?"Submit procurement enquiry":"Prepare procurement email"}</button>
    <div aria-live="polite" className="text-sm leading-relaxed">
      {status==="accepted"&&<p className="font-semibold text-brand-600">Your enquiry was accepted by the submission service. Our team will review it.</p>}
      {status==="email"&&<p className="text-slate-700">Your email app should open with the enquiry. Please send the email yourself; delivery has not been confirmed.</p>}
      {status==="error"&&<p className="text-red-700">We could not confirm submission. Please try again or email <a className="underline" href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a>.</p>}
    </div>
  </form>;
}
