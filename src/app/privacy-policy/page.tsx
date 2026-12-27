import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { socialMetadata } from "@/lib/seo";

const title = "Privacy Policy";
const description = "How CDCS handles website, customer and social messaging data, and how to exercise your privacy choices.";
const path = "/privacy-policy/";

export const metadata = {
  title, description, alternates: { canonical: path },
  ...socialMetadata({ title, description, path }),
};

export default function PolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-28 pt-32 text-base leading-7 text-slate-700 [&_a]:font-semibold [&_a]:text-blue-800 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-950 [&_p]:mb-4">
      <p className="text-sm font-semibold uppercase tracking-wider">CDCS Inc. · 26 December 2026</p>
      <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-950">{title}</h1>
      <p>Capital Detailing &amp; Cleaning Services Inc. (CDCS) manages the information we receive when you visit our website, contact us, or use our mobile cleaning and facilities services in Guyana. This policy covers CDCS Enterprise Messaging and our internal customer management system.</p>
      <h2>Information we receive</h2>
      <p>We may receive your name, organisation, email, phone number, service location, access instructions, preferred dates, measurements, photographs, videos and correspondence. Service records may include quotations, bookings, invoices, payment status and feedback. Please avoid sending unrelated personal details or images of bystanders.</p>
      <p>When you contact us through Facebook Messenger, Instagram or WhatsApp, we may receive your platform identifier, profile name and image, message content, attachments, conversation identifiers, timestamps and delivery information. Meta permissions may also provide access to our Page and connected account details, Page content, interactions, follower identifiers and insights.</p>
      <h2>Why we use this information</h2>
      <p>We use account details to identify our business channels and route messages. We use conversations to answer enquiries, match existing customer records, prepare quotes, arrange inspections, deliver services and resolve complaints. We may use automated tools to organise messages, prioritise requests and draft responses. You can ask for a person to review your enquiry.</p>
      <p>We also use records for accounting, fraud prevention, security and legal obligations. We do not sell customer information or use private Meta messages to target advertising.</p>
      <h2>Website analytics and external links</h2>
      <p>Our website uses Google Analytics to measure visits and actions such as clicks on contact links. Cookies and similar technologies may collect device and browser details, online identifiers, approximate location and pages visited. Hosting logs may include IP addresses. You can block or clear cookies in your browser or use the <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out</a>. External messaging and email services apply their own privacy policies.</p>
      <h2>Who handles the information</h2>
      <p>We limit access to authorised personnel and providers supporting our work. These may include Vercel for hosting, Google for email and analytics, OpenAI for business software and AI assistance, and Meta and Wati for messaging where used. Providers may process data outside Guyana. We may disclose necessary information to fulfil a service request, meet legal requirements or protect people and property.</p>
      <h2>Security and retention</h2>
      <p>We use access controls to protect business records. No online system is completely secure. We keep information only as long as needed for the enquiry, ongoing service, accounting, legal requirements or a dispute. We delete or anonymise information when those reasons end. Backup copies may remain until the normal backup cycle expires.</p>
      <h2>Your choices</h2>
      <p>Contact us below to request access, correction, restriction or deletion, withdraw consent where applicable, stop marketing or raise a concern. We may verify your identity first. See our <Link href="/data-deletion/">deletion instructions</Link> for the details we need.</p>
      <p>Our services are intended for adults and organisations. If a child has shared information with us, a parent or guardian can contact us to request removal. We will post updates to this policy here with a revised date.</p>
      <h2>Contact CDCS</h2>
      <p>Capital Detailing &amp; Cleaning Services Inc.<br />Georgetown, Guyana<br />
        <a href={siteConfig.contact.emailHref}>{siteConfig.contact.email}</a><br />
        <a href={siteConfig.contact.whatsappHref}>WhatsApp +592 625 2141</a>
      </p>
      <Link href="/data-deletion/">Customer Data Deletion Policy</Link>
    </article>
  );
}
