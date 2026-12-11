import type { Metadata } from "next";
import Link from "next/link";
import { CapabilityDivisions } from "@/components/CapabilityDivisions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/CTABanner";
import { ProjectImage } from "@/components/ProjectImage";
import { services, getServiceBySlug } from "@/lib/services-data";
import { serviceHeroImage, projectImageByFile } from "@/lib/project-images";
import { serviceIconMap, IconCheck, IconArrowRight } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";
import { pageLd, socialMetadata } from "@/lib/seo";

const SERVICES_DESCRIPTION =
  "Explore CDCS soft facilities management, industrial cleaning, fleet maintenance cleaning, grounds maintenance and specialized commercial cleaning services across Guyana.";

export const metadata: Metadata = {
  title: "CDCS Facilities & Industrial Cleaning Services in Guyana",
  description: SERVICES_DESCRIPTION,
  alternates: { canonical: "/services/" },
  ...socialMetadata({
    title: `CDCS Facilities & Industrial Cleaning Services in Guyana | ${siteConfig.brandName}`,
    description: SERVICES_DESCRIPTION,
    path: "/services/",
  }),
};

const pageJsonLd = pageLd({
  path: "/services/",
  name: `CDCS Facilities & Industrial Cleaning Services in Guyana | ${siteConfig.brandName}`,
  description: SERVICES_DESCRIPTION,
  trail: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
  ],
});

// Commercial & Janitorial Cleaning is the core commercial offering — given a
// spotlight panel above the full grid.
const featured = getServiceBySlug("commercial-janitorial-cleaning")!;
const featuredImage = serviceHeroImage(featured.slug);

// Full grid: every service, with the featured one moved to the end so the
// spotlight and the grid don't open on the same card.
const gridServices = [
  ...services.filter((s) => s.slug !== featured.slug),
  featured,
];

// Common ways clients combine services — an internal-linking aid, not a claim.
const combinations = [
  {
    title: "Office program + periodic deep clean",
    body: "A recurring janitorial schedule for day-to-day upkeep, with a deep clean booked each quarter or ahead of an event.",
    links: [
      { label: "Commercial & Janitorial Cleaning", href: "/services/commercial-janitorial-cleaning/" },
      { label: "Deep Cleaning", href: "/services/deep-cleaning/" },
    ],
  },
  {
    title: "Carpet + office chair care",
    body: "Commercial carpet extraction and office-chair cleaning booked for the same evening or weekend, on a maintenance schedule alongside the janitorial programme.",
    links: [
      { label: "Commercial Carpet Cleaning", href: "/services/carpet-cleaning/" },
      { label: "Upholstery & Office Chair Cleaning", href: "/services/upholstery-fabric-extraction/" },
    ],
  },
  {
    title: "Building exterior + facility program",
    body: "Pressure washing for entrances, walkways, and facades alongside a structured interior cleaning program for the whole site.",
    links: [
      { label: "Pressure Washing", href: "/services/pressure-washing/" },
      { label: "Commercial Facility Cleaning", href: "/services/commercial-facility-cleaning/" },
    ],
  },
  {
    title: "Vehicle washing + detailing",
    body: "Routine car wash or WashCare washing to keep vehicles presentable day to day, scheduled fleet washing for company vehicles, and full mobile detailing when a vehicle needs more than a wash.",
    links: [
      { label: "Car Wash & Mobile Vehicle Washing", href: "/services/car-wash-mobile-vehicle-washing/" },
      { label: "Fleet & Heavy Equipment Washing", href: "/services/fleet-washing/" },
      { label: "Mobile Vehicle Detailing", href: "/services/mobile-detailing/" },
    ],
  },
  {
    title: "WashCare — recurring vehicle care",
    body: "Skip the rebooking. WashCare keeps a vehicle or fleet on a scheduled monthly wash — Bay, Mobile, or Fleet plans with predictable pricing from the same rates used in the estimator.",
    links: [{ label: "WashCare Plans & Pricing", href: "/washcare/" }],
  },
];

export default function ServicesPage() {
  const FeaturedIcon = serviceIconMap[featured.icon];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 parallax-bg bg-grid-dark opacity-50" aria-hidden />
        <div className="pointer-events-none absolute inset-0 brand-glow opacity-80" aria-hidden />
        <div className="container-page relative">
          <nav className="mb-5 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-accent-400">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-300">Services</span>
          </nav>
          <p className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-accent-400">
            <span className="h-px w-6 bg-accent-400/60" aria-hidden />
            Our Services
          </p>
          <h1 className="max-w-2xl text-pretty text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Institutional Facilities &amp; Industrial Cleaning Capabilities
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every service below can be delivered as a one-time project or a recurring contract,
            scaled to your property, fleet, or facility in Georgetown or anywhere in Guyana.
          </p>
        </div>
      </section>

      <CapabilityDivisions />

      {/* ================= FEATURED: COMMERCIAL & JANITORIAL ================= */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {featuredImage && (
              <div className="relative order-1 rounded-2xl border border-navy-900/10 bg-white p-2 shadow-xl shadow-navy-900/15 lg:order-2">
                <span
                  aria-hidden
                  className="absolute -right-3 -top-3 hidden h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-accent-500/70 sm:block"
                />
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <ProjectImage image={featuredImage} priority className="h-full w-full object-cover" />
                </div>
              </div>
            )}
            <div className="order-2 lg:order-1">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-white">
                {FeaturedIcon && <FeaturedIcon className="h-6 w-6" />}
              </span>
              <p className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
                <span className="h-px w-6 bg-brand-600/50" aria-hidden />
                Core Commercial Service
              </p>
              <h2 className="text-pretty text-[1.9rem] font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                {featured.shortDescription} We build the program around your operating hours, foot
                traffic, and facility layout, and keep it consistent with supervised teams and
                regular quality checks.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {featured.whatsIncluded.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={`/services/${featured.slug}/`}
                  variant="primary"
                  size="lg"
                  icon={<IconArrowRight className="h-5 w-5" />}
                >
                  View the Service
                </Button>
                <Button href="/quote/" variant="ghost" size="lg">
                  Request a Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FULL RANGE (editorial photo grid, dark) ================= */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 parallax-bg bg-grid-dark opacity-50" aria-hidden />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="What We Offer"
            title="Complete Service Directory"
            description="Commercial cleaning is where most clients start. These are the other programs we run across Guyana — book any of them on its own or alongside a cleaning contract."
            light
          />
          <div data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gridServices.map((service) => {
              const img =
                serviceHeroImage(service.slug) ??
                (service.heroImage ? projectImageByFile(service.heroImage) : null);
              return (
                <Link
                  key={service.slug}
                  data-pop-scroll data-depth-tilt href={`/services/${service.slug}/`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-navy-900 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-white/25 hover:shadow-xl hover:shadow-black/40 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 active:translate-y-0"
                >
                  {img && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <div className="parallax-media">
                        <ProjectImage
                          image={img}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                        />
                      </div>
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/50"
                        aria-hidden
                      />
                      <span className="absolute left-3 top-3 rounded bg-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-950">
                        {service.category}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-white">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent-400 transition-colors group-hover:text-accent-300">
                      Explore
                      <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= COMMON COMBINATIONS (internal linking aid) ================= */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Getting Started"
            title="Not Sure Which Service You Need?"
            description="Most clients combine two or three of our services. A few common pairings — tell us your situation and we'll confirm the right scope."
          />
          <div data-reveal="stagger" className="mt-12 grid gap-5 lg:grid-cols-3">
            {combinations.map((combo) => (
              <div
                key={combo.title}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-bold text-navy-900">{combo.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{combo.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {combo.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-navy-800 transition-colors hover:border-brand-400 hover:text-brand-700"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/quote/" variant="ghost" size="md" icon={<IconArrowRight className="h-4 w-4" />}>
              Request a Quote
            </Button>
          </div>
        </div>
      </section>

      <CTABanner primaryLabel="Request a Corporate Proposal" />
    </>
  );
}
