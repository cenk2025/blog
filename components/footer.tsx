import { Dictionary, Locale } from "@/lib/i18n";
import { company, companySocials, products } from "@/lib/site";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";

const socialIcons = { linkedin: Linkedin, instagram: Instagram, youtube: Youtube };

const linkClass = "inline-flex min-h-[44px] items-center text-[17px] text-fg-2 transition hover:text-fg";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  const links = [
    { label: dict.nav.blog, href: `/${locale}/blog` },
    { label: dict.nav.categories, href: `/${locale}/categories` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.contact, href: `/${locale}/contact` }
  ];

  return (
    <footer className="bg-bg-alt">
      <div className="container-wide py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div>
            <Logo className="h-7 w-auto" />
            <p className="mt-5 text-[19px] font-semibold text-fg">{dict.footer.tagline}</p>
            <p className="mt-1 text-[17px] text-fg-2">{dict.footer.product}</p>
            <ul className="-ml-3 mt-5 flex gap-1">
              {companySocials.map((social) => {
                const Icon = socialIcons[social.key];
                return (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`VOON IQ – ${social.label}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-fg-2 transition hover:bg-fill hover:text-fg"
                    >
                      <Icon className="h-[22px] w-[22px]" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            <FooterColumn title={dict.footer.blogTitle}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={dict.footer.productsTitle}>
              {products.map((product) => (
                <li key={product.href}>
                  <a href={product.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {product.label}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title={dict.footer.contactTitle}>
              <li>
                <a href={`mailto:${company.email}`} className={linkClass}>
                  {company.email}
                </a>
              </li>
              <li>
                <a href={company.url} target="_blank" rel="noreferrer" className={linkClass}>
                  voon.fi
                </a>
              </li>
              <li className="flex min-h-[44px] items-center text-[17px] text-fg-2">
                {dict.contactPage.locationValue}
              </li>
            </FooterColumn>
          </div>
        </div>

        <p className="mt-14 text-[15px] leading-relaxed text-fg-2">
          © {year} {company.legalName} · {dict.footer.businessIdLabel} {company.businessId}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-[17px] font-semibold text-fg">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}
