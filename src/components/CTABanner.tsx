import { Button } from "@/components/ui/Button";
import { IconWhatsapp, IconArrowRight } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";

export function CTABanner({
  title = "Need a Professional Cleaning Solution?",
  description = "Tell us what needs to be cleaned and our team will help determine the right service for your property, fleet, or facility.",
  primaryLabel = "Request a Quote",
  primaryHref = "/quote/",
  whatsappMessage = "Hello CDCS, I'd like to request a quote.",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="depth-cta relative overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute inset-0 parallax-bg bg-grid-dark opacity-40" aria-hidden />
      <div className="pointer-events-none absolute inset-0 brand-glow opacity-80" aria-hidden />
      <div className="container-page relative py-16 sm:py-20">
        <div className="depth-cta-panel mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} variant="accent" size="lg" icon={<IconArrowRight className="h-5 w-5" />}>
              {primaryLabel}
            </Button>
            <Button
              href={siteConfig.contact.whatsappHrefWithMessage(whatsappMessage)}
              variant="outline"
              size="lg"
              icon={<IconWhatsapp className="h-5 w-5" />}
              external
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
