import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { socialMetadata } from "@/lib/seo";

const title = "Customer Data Deletion Policy";
const description = "Request deletion of your CDCS customer information, including data received through Facebook, Instagram and WhatsApp.";
const path = "/data-deletion/";

export const metadata = {
  title, description, alternates: { canonical: path },
  ...socialMetadata({ title, description, path }),
};

export default function PolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-28 pt-32 text-base leading-7 text-slate-700 [&_a]:font-semibold [&_a]:text-blue-800 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-950 [&_p]:mb-4">
      <p className="text-sm font-semibold uppercase tracking-wider">CDCS Inc. · 26 December 2026</p>
      <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-950">{title}</h1>
      <p>You can request deletion of your personal information held by Capital Detailing &amp; Cleaning Services Inc. (CDCS), including data received through CDCS Enterprise Messaging, Facebook Messenger, Instagram, WhatsApp, our website, email or telephone. You do not need an ERP account.</p>
      <h2>1. Send your request</h2>
      <p><a href={siteConfig.contact.emailHref + "?subject=Customer%20data%20deletion%20request"}>Email admin@cdcsincgy.com</a> with the subject “Customer data deletion request” or send the same request by <a href={siteConfig.contact.whatsappHref}>WhatsApp to +592 625 2141</a>.</p>
      <p>Tell us the name or handle you used, the channel, the approximate date of contact and what you want deleted. Include a booking reference if helpful. To request deletion of all eligible data, say so. Never send a password, verification code or payment card details.</p>
      <h2>2. Confirm your identity</h2>
      <p>We may ask you to confirm the request through the original account, email address or phone number. If you no longer have access, tell us so we can discuss another way to verify the request.</p>
      <h2>3. Receive the outcome</h2>
      <p>After verification, we will locate matching records, including contact details, platform identifiers, messages, media and linked enquiry records. We will delete or anonymise eligible information and ask providers handling it for us to do the same where necessary. We will reply with the outcome and explain any limits or further steps. You can check progress by replying in the same thread.</p>
      <h2>What may remain</h2>
      <p>We may retain records needed for an active contract, accounting or legal obligations, security, dispute resolution or evidence of how we handled your request. We limit their use to those purposes. Backup copies may persist until the normal backup cycle expires.</p>
      <p>Deletion from CDCS does not close your social media account or remove independent copies held by other people or platforms. Use the relevant platform’s own privacy controls for those copies. Removing a platform connection alone may leave previous CDCS records in place.</p>
      <h2>Contact CDCS</h2>
      <p>Capital Detailing &amp; Cleaning Services Inc.<br />Georgetown, Guyana<br />
        <a href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a><br />
        <a href={siteConfig.contact.whatsappHref}>WhatsApp +592 625 2141</a>
      </p>
      <Link href="/privacy-policy/">Privacy Policy</Link>
    </article>
  );
}
