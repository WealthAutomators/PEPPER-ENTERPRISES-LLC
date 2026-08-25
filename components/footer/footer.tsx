import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <p className="font-display text-3xl tracking-wide text-white">PEPPER</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent">Enterprises LLC</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">{company.description}</p>
            <div className="mt-6 space-y-1 text-sm text-white/70">
              <p className="font-medium text-white">{company.name}</p>
              <a href={`mailto:${company.email}`} className="block transition-colors hover:text-accent">
                {company.email}
              </a>
              <p>
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </p>
            </div>
          </div>

          {(
            [
              ["Shop", footerLinks.shop],
              ["Categories", footerLinks.categories],
              ["Customer Care", footerLinks.customerCare],
              ["Company", footerLinks.company],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/65 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Policies
          </h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.policies.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/65 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Separator className="bg-white/10" />

      <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <p className="text-sm text-white/50">{company.copyright}</p>
        <div className="flex items-center gap-2">
          {paymentMethods.map((method) => (
            <Image key={method.name} src={method.icon} alt={method.name} width={40} height={28} className="opacity-80" />
          ))}
        </div>
      </Container>
    </footer>
  );
}
