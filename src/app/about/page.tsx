import { VisualProjectStrip } from "@/components/gallery/VisualProjectStrip";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { DeliveryModel } from "@/components/DeliveryModel";
import { ProjectImage } from "@/components/ProjectImage";
import { LocalContentCredential } from "@/components/LocalContentCredential";
import { GcciMembership } from "@/components/GcciMembership";
import { whyChooseUs } from "@/lib/content-data";
import { aboutImage, projectImageByFile } from "@/lib/project-images";
import { iconMap } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";
import { pageLd, socialMetadata } from "@/lib/seo";

const ABOUT_TITLE = "About CDCS Inc. — Facilities & Industrial Cleaning Contractor in Guyana";
const ABOUT_DESCRIPTION =
  "Capital Detailing and Cleaning Services Inc. (CDCS Inc.): a Guyanese soft facilities management and industrial cleaning contractor operating since 2022.";

export const metadata: Metadata = {
  title: { absolute: ABOUT_TITLE },
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about/" },
  ...socialMetadata({ title: ABOUT_TITLE, description: ABOUT_DESCRIPTION, path: "/about/" }),
};

const pageJsonLd = pageLd({
  path: "/about/",
  name: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  trail: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ],
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 parallax-bg bg-grid-dark opacity-50" aria-hidden />
        <div className="pointer-events-none absolute inset-0 brand-glow opacity-80" aria-hidden />
        <div className="container-page relative">
          <nav className="mb-5 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-accent-400">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-300">About</span>
          </nav>
          <p className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-accent-400">
            <span className="h-px w-6 bg-accent-400/60" aria-hidden />
            About CDCS
          </p>
          <h1 className="max-w-3xl text-pretty text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            A Guyanese Facilities Services Contractor Built for Institutional Operations
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow="Who We Are" title={siteConfig.companyName} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              <p>
                {siteConfig.companyName}, operating as {siteConfig.brandName}, is a
                Georgetown-based company that has provided professional cleaning, detailing,
                pressure washing, and facility-support services since 2022. Its services are
                offered to businesses, organizations, government agencies, commercial properties,
                fleet operators, and individual clients throughout Guyana.
              </p>
              <p>
                We work with corporate offices, property managers, restaurants, retail
                businesses, warehouses, construction companies, transportation and logistics
                operators, and organizations that require recurring{" "}
                <Link href="/services/commercial-janitorial-cleaning/" className="font-semibold text-brand-600 hover:underline">
                  janitorial services
                </Link>{" "}
                — supporting defined workplace standards and recurring service requirements. Individual vehicle care remains available through our customer services.
              </p>
              <p>
                Our approach is built around organized service delivery: defined scopes of work,
                trained cleaning teams, professional-grade equipment, and scheduling that fits
                around your operation rather than disrupting it. Whether you need a single
                project completed or an ongoing service contract managed, CDCS is structured to
                support it.
              </p>
              <p>
                For commercial and public-sector clients, that covers{" "}
                <Link href="/services/commercial-janitorial-cleaning/" className="font-semibold text-brand-600 hover:underline">
                  commercial cleaning and janitorial programmes
                </Link>
                ,{" "}
                <Link href="/services/carpet-cleaning/" className="font-semibold text-brand-600 hover:underline">
                  commercial carpet cleaning
                </Link>
                ,{" "}
                <Link href="/services/upholstery-fabric-extraction/" className="font-semibold text-brand-600 hover:underline">
                  office chair and upholstery cleaning
                </Link>
                ,{" "}
                <Link href="/services/pressure-washing/" className="font-semibold text-brand-600 hover:underline">
                  pressure washing
                </Link>
                , and{" "}
                <Link href="/services/fleet-washing/" className="font-semibold text-brand-600 hover:underline">
                  fleet and heavy equipment washing
                </Link>
                . See the{" "}
                <Link href="/industries/" className="font-semibold text-brand-600 hover:underline">
                  sectors we serve
                </Link>{" "}
                and{" "}
                <Link href="/projects/" className="font-semibold text-brand-600 hover:underline">
                  recent project case studies
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl border border-navy-900/10 bg-white p-2 shadow-xl shadow-navy-900/10">
            <span
              aria-hidden
              className="absolute -right-3 -top-3 hidden h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-accent-500/70 sm:block"
            />
            <div className="overflow-hidden rounded-xl">
              <ProjectImage image={projectImageByFile("cdcs-team-commercial-cleaning-equipment")} className="w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-14"><div className="container-page"><VisualProjectStrip title="Our people, equipment and work" images={[aboutImage,projectImageByFile("commercial-carpet-large-area-machine"),projectImageByFile("commercial-truck-yard-cleaning")]}/></div></section>
      <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Registration & Credentials"
              title="A Registered Guyanese Company"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              <p>
                {siteConfig.companyName} has operated as {siteConfig.brandName} since 2022 and
                holds a Government of Guyana Local Content Certificate of Registration, issued
                under Section 6(2) of the Local Content Act, and is listed on the public Local
                Content Register administered by the Local Content Secretariat.
              </p>
              <p>
                CDCS is also a member of the Georgetown Chamber of Commerce &amp; Industry (GCCI)
                since March 2025, and is listed in the Chamber&apos;s official member directory.
              </p>
              <p>
                Procurement teams can check the certificate directly on the official register
                using the certificate number.{" "}
                <Link href="/credentials/" className="font-semibold text-brand-600 hover:underline">
                  See all company credentials
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <LocalContentCredential headingLevel="h3" linkToCredentials={false} />
            <GcciMembership headingLevel="h3" />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Our Standards" title="How We Operate" align="center" />
          <dl className="mx-auto mt-12 grid max-w-4xl gap-x-10 gap-y-1 sm:grid-cols-2">
            {whyChooseUs.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex gap-4 border-b border-slate-200 py-5"
                >
                  <span className="mt-0.5 shrink-0 text-brand-600">
                    {Icon && <Icon className="h-5 w-5" />}
                  </span>
                  <div>
                    <dt className="font-bold text-navy-900">{item.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.description}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
          <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <DeliveryModel />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl border-l-4 border-accent-500 pl-6 sm:pl-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600">Our Mission</h2>
            <p className="mt-4 text-xl font-medium leading-relaxed text-navy-900 sm:text-2xl">
              To give organizations and property owners throughout Guyana a dependable,
              professional cleaning and facility-services partner — one that treats every
              contract, large or small, with the same standard of care and attention to detail.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Corporate Governance" title="Structured, Accountable Service Delivery" description="We organize service delivery around management oversight, defined responsibilities, site supervision and documented operating procedures." />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {title:"Management & client coordination",body:"Service requirements, commercial terms and mobilization are agreed before delivery."},
              {title:"Operational supervision",body:"Teams work to agreed scopes, site requirements and inspection procedures."},
              {title:"Health, safety & quality",body:"Our documented policies guide hazard identification, PPE, site rules and quality checks."},
            ].map(item => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-6"><h3 className="font-heading text-xl font-semibold text-navy-900">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-600">{item.body}</p></article>)}
          </div>
          <Link href="/credentials/" className="mt-6 inline-flex min-h-11 items-center font-semibold text-brand-600 hover:underline">Review our corporate credentials</Link>
        </div>
      </section>

      <CTABanner
        primaryLabel="Request a Corporate Proposal"
        title="Ready to Work With CDCS?"
        description="Tell us about your property, fleet, or facility and we'll help you build the right service plan."
      />
    </>
  );
}
