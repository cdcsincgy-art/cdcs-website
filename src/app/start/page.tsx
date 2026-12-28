"use client";
import {useState,useRef,useEffect,type FormEvent} from "react";

import {trackEvent} from "@/lib/analytics";
import {inbound} from "@/lib/inbound";
const choices=["Office & janitorial cleaning","Deep cleaning","Carpet & upholstery","Post-construction cleaning","Fleet washing","Mobile detailing","Pressure washing","Floor care","Grounds maintenance","Other cleaning"];
const wa="https://wa.me/5926252141?text=";
export default function Start(){
 const [service,pick]=useState(""),[busy,setBusy]=useState(false),[error,warn]=useState(""),[sent,finish]=useState(""),[tag,tagged]=useState("gy_mobile");
 const lock=useRef(false),ref=useRef(""),panel=useRef<HTMLDivElement>(null);
 useEffect(()=>{document.title="Request a mobile cleaning quote | CDCS Guyana";const q=new URLSearchParams(location.search),code=q.get("utm_campaign")||"";if(/^(gy_(mobile|office|fleet|carpet|build|deep|pressure|fabric|grounds|floor)|gbp_profile|cdcs-[a-f0-9]{12})$/.test(code))tagged(code);const index=["office","deep","carpet","build","fleet","detail","pressure","floor","grounds"].indexOf(q.get("service")||"");if(index>=0)pick(choices[index]);},[]);
 useEffect(()=>{if(sent)panel.current?.focus()},[sent]);
 const endpoint="https://staff.cdcsincgy.com/quote-request";
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault();if(lock.current||sent)return;
 const data=new FormData(e.currentTarget),field=(n:string)=>String(data.get(n)||"").trim();
 if(field("_gotcha"))return;
 if(!field("fullName")||!field("location")||!choices.includes(service)||!/^\+?[0-9 ()-]+$/.test(field("phone"))||!/^\d{7,15}$/.test(field("phone").replace(/\D/g,""))){warn("Please check your name, phone number, service and area.");return}
 if(field("preferredContact")==="Email"&&!field("email")){warn("Enter an email address or choose phone or WhatsApp.");return}
 lock.current=true;setBusy(true);warn("");
 const internal=field("fullName")==="CDCS INTERNAL TEST"&&field("email")==="admin@cdcsincgy.com"&&field("phone").replace(/\D/g,"")==="5926252141";
 const key=ref.current||((internal?"TEST-GY-":"GY-")+crypto.randomUUID().replaceAll("-","").slice(0,16).toUpperCase());ref.current=key;
 const q=new URLSearchParams(location.search),src=q.get("utm_source")?.toLowerCase(),ch=src==="facebook"?"Facebook":src==="instagram"?"Instagram":src==="whatsapp"?"WhatsApp":src==="google"&&tag==="gbp_profile"?"Google Maps":inbound().origin;
 data.set("discovery",ch+" / "+tag);data.set("campaignCode",tag);data.set("reference",key);data.set("route","Website form");data.set("_subject","CDCS Request a Quote | "+key);
 try{
 const form=Object.fromEntries(data.entries());
 delete form.route;delete form._subject;
 const r=await fetch(endpoint,{method:"POST",redirect:"error",credentials:"omit",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(form),signal:AbortSignal.timeout(20000)});
 const response=await r.json();
 if(!r.ok||!response||response.ok!==true||response.reference!==key)throw Error();
 finish(key);
 }catch{warn("We couldn’t confirm delivery. Please WhatsApp us with reference "+key+" so we can check before you resubmit.");lock.current=false}
 finally{setBusy(false)}
 }
 useEffect(()=>{if(sent&&!sent.startsWith("TEST-"))trackEvent("generate_lead",{service,campaign:tag,form:"mobile_request"})},[sent,service,tag]);
 return <section className="cdStart">
 <style>{`
 .cdStart{background:#eef3f1;padding:clamp(24px,5vw,74px) 5% 90px;color:#0b2439}
 .cdStart .csWrap{max-width:1110px;margin:auto;display:grid;grid-template-columns:1fr 1.04fr;border-radius:24px;overflow:hidden;box-shadow:0 14px 50px #05273912;background:white}
 .cdStart .csPhoto{background:linear-gradient(10deg,#061a2afb 2%,#061d30b5 52%,#081c2c20),url(/images/projects/carpet-gallery/office-carpet-crew.webp) center/cover;color:white;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(22px,4vw,52px)}
 .cdStart h1{color:white;font-size:clamp(32px,4vw,54px);line-height:1.06;font-weight:800;letter-spacing:-.045em;margin:14px 0}
 .cdStart p{line-height:1.5;margin:8px 0}
 .cdStart .csBox{padding:clamp(20px,3vw,40px);min-width:0}
 .cdStart h2{font-size:26px;line-height:1.2;font-weight:800;margin:0 0 12px}
 .cdStart label{display:block;font-size:14px;font-weight:650;margin:12px 0}
 .cdStart input,.cdStart select,.cdStart textarea{display:block;width:100%;border:1px solid #c4d2d6;border-radius:9px;padding:11px;margin-top:5px;color:#123049;font-size:16px;font-weight:400;background:white}
 .cdStart .csGrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
 .cdStart .csGrid label{margin:5px 0;min-width:0}
 .cdStart small{display:block;font-size:13px;line-height:1.5}
 .cdStart .csGo{display:block;background:#075943;color:white;width:100%;font-size:17px;font-weight:700;text-align:center;border-radius:10px;padding:14px 6px;margin:14px 0;cursor:pointer}
 .cdStart a:not(.csGo){text-decoration:underline;text-underline-offset:4px;font-weight:600}
 @media(max-width:760px){.cdStart .csWrap{grid-template-columns:1fr}.cdStart{padding:14px 3% 96px}.cdStart .csPhoto{background-position:center 39%;padding-top:82px}.cdStart h1{font-size:34px}.cdStart .csPhoto p{font-size:15px}}
 @media(max-width:440px){.cdStart .csGrid{grid-template-columns:1fr}}
 `}</style>
 <div className="csWrap"><div className="csPhoto"><small style={{letterSpacing:2,fontWeight:750}}>CDCS INC. · GUYANA</small>
 <h1>Professional cleaning at your location.</h1>
 <p>From a single sofa to a full office or fleet, our mobile team comes to you. Choose a one-time clean or ask about a recurring contract.</p>
 <p><a href="/our-work/">See our work</a> &nbsp; · &nbsp; <a href="tel:+5926252141">+592 625 2141</a></p></div>
 <div className="csBox" ref={panel} tabIndex={-1}>
 {sent?<div role="status"><small>REQUEST RECEIVED · {sent}</small><h2>Thank you for choosing CDCS.</h2><p>We received your request for {service.toLowerCase()}. Our team will review the scope and contact you about a quote or site visit. No booking or price is confirmed yet.</p><p>Keep your reference <b>{sent}</b>. To add photos to this request, send them in WhatsApp with your reference.</p><a className="csGo" href={wa+encodeURIComponent("Hello CDCS, these photos are for "+sent+".")}>Add photos on WhatsApp</a><a href="/">Return to CDCS</a></div>:<>
 <h2>Request a free quote</h2>
 {endpoint?<form onSubmit={submit}>
 <div hidden><input name="_gotcha" tabIndex={-1} autoComplete="off"/></div>
 <label>What needs cleaning?<select name="service" required value={service} onChange={e=>pick(e.target.value)}><option value="">Choose a service</option>{choices.map(c=><option key={c}>{c}</option>)}</select></label>
 <div className="csGrid">
 <label>Your name<input name="fullName" required autoComplete="name" maxLength={100}/></label>
 <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+592 …" required maxLength={22}/></label>
 <label>Area or town<input name="location" placeholder="e.g. Georgetown" maxLength={100} required/></label>
 <label>Best way to reply<select name="preferredContact"><option>WhatsApp</option><option>Phone call</option><option>Email</option></select></label></div>
 <label>Email for quotation (optional)<input type="email" name="email" autoComplete="email" maxLength={160}/></label>
 <label>How often?<select name="frequency"><option>One-Time</option><option>Weekly</option><option>Monthly</option><option>Recurring contract</option><option>To discuss</option></select></label>
 <label>Job details (optional)<textarea rows={2} maxLength={700} name="description" placeholder="Size, number of vehicles, preferred date or company name"/></label>
 <small>CDCS uses your details to respond to this request. Please leave out private access codes and payment information.</small>
 {error&&<p role="alert" style={{color:"#9c2d13"}}>{error}</p>}
 <button className="csGo" disabled={busy} type="submit">{busy?"Sending…":"Request my quote →"}</button></form>:<p>Online requests are temporarily unavailable. Contact us directly for a quote.</p>}
 <a href={wa+encodeURIComponent("Hello CDCS, "+(error&&ref.current?"please check my request "+ref.current:"I need a quote for "+(service||"mobile cleaning"))+" ("+tag+").")}>Chat on WhatsApp</a> &nbsp; · &nbsp; <a href="mailto:admin@cdcsincgy.com">Email CDCS</a>
 </>}</div></div></section>
}
