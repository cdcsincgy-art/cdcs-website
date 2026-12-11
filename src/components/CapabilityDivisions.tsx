import { ProjectImage } from "@/components/ProjectImage";
import { projectImageByFile } from "@/lib/project-images";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconArrowRight } from "@/components/icons";

const photos = ["cdcs-team-commercial-cleaning-equipment","fleet-washing-equipment-yard","commercial-truck-yard-cleaning","pressure-washing-concrete-surface-cleaner","commercial-carpet-large-area-machine"];
const divisions = [
  { id: "facilities-management", name: "Facilities Management", description: "Soft facilities management: recurring commercial janitorial programmes, workplace hygiene and coordinated facility cleaning.", links: [{label:"Commercial & Janitorial Cleaning", href:"/services/commercial-janitorial-cleaning/"},{label:"Commercial Facility Cleaning", href:"/services/commercial-facility-cleaning/"}] },
  { id: "industrial-cleaning", name: "Industrial Cleaning", description: "Onshore cleaning for warehouses, workshops, commercial yards and equipment, subject to agreed scope and site safety requirements.", links:[{label:"Industrial Pressure Washing",href:"/services/pressure-washing/"},{label:"Heavy Equipment Washing",href:"/services/fleet-washing/"}] },
  { id: "fleet-cleaning", name: "Fleet Maintenance Cleaning", description: "Scheduled and project-based cleaning for commercial trucks, trailers and operating fleets, coordinated around dispatch requirements.", links:[{label:"Fleet & Heavy Equipment Washing",href:"/services/fleet-washing/"}] },
  { id: "grounds-maintenance", name: "Grounds & Exterior Maintenance", description: "Routine grounds maintenance, vegetation control and exterior surface cleaning, with site-specific schedules and scope agreed before mobilization.", links:[{label:"Exterior Pressure Washing",href:"/services/pressure-washing/"},{label:"Discuss Grounds Maintenance",href:"/quote/"}] },
  { id: "specialized-cleaning", name: "Specialized Cleaning", description: "Commercial carpet and upholstery cleaning, floor care, deep cleaning and post-construction cleaning for handover and periodic maintenance.", links:[{label:"Commercial Carpet Cleaning",href:"/services/carpet-cleaning/"},{label:"Upholstery & Office Chair Cleaning",href:"/services/upholstery-fabric-extraction/"},{label:"Post-Construction Cleaning",href:"/services/post-construction-cleaning/"},{label:"Discuss Floor Care",href:"/quote/"}] },
];

export function CapabilityDivisions() {
  return (
    <section id="capability-divisions" data-section-stop aria-label="Corporate capability divisions" className="py-16 sm:py-20 bg-slate-50">
      <div className="container-page">
        <SectionHeading eyebrow="Our Capabilities" title="Five Divisions. One Accountable Service Partner." description="Select a capability to explore existing services or discuss a tailored scope for your facility." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division, i) => (
            <article data-pop-scroll data-depth-tilt data-scroll-entry key={division.id} id={division.id} className="depth-panel group scroll-mt-32 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <Link href={division.links[0].href} aria-label={"Explore "+division.name} data-depth-scroll data-scroll-image className="block aspect-[16/10] overflow-hidden"><ProjectImage image={projectImageByFile(photos[i])} className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"/></Link>
              <div className="p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Division {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-navy-900">{division.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{division.description}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4">
                {division.links.map(link => (
                  <li key={link.label}><Link href={link.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">{link.label}<IconArrowRight aria-hidden className="h-4 w-4 shrink-0" /></Link></li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">Our facilities management offering focuses on soft services. Engineering, electrical, HVAC and hazardous-process cleaning are not included in this offering.</p>
      </div>
    </section>
  );
}
