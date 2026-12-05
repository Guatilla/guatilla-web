"use client";

import { useEffect, useState } from "react";
import Link from "./LocalizedLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Search, ChevronRight } from "lucide-react";
import MobileMenu from "./MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import { SITE_ROUTES } from "@/lib/routes";
import { useCart } from "./CartProvider";
import { useLocale } from "@/i18n/LocaleProvider";
import { SHARED_COPY } from "@/i18n/copy";
import { stripLocaleFromPathname } from "@/i18n/config";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-coffee focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream";

function Logo({ small, label }: { small: boolean; label: string }) {
  const size = small ? "h-9 w-9" : "h-11 w-11";
  const imageSize = small ? "w-[60px] lg:w-[63px]" : "w-[72px] lg:w-[82px]";
  const labelOffset = small ? "left-[68px] lg:left-[71px]" : "left-[80px] lg:left-[90px]";
  return (
    <span className={"relative block shrink-0 " + size}>
      <Image
        src="/assets/kaffe-guatilla-logo-p1.png"
        alt=""
        width={800}
        height={748}
        sizes={small ? "(min-width: 1024px) 63px, 60px" : "(min-width: 1024px) 82px, 72px"}
        priority
        className={"absolute left-0 top-1/2 h-auto max-w-none -translate-y-1/2 " + imageSize}
      />
      <span className={"absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-sans text-xs font-semibold leading-none text-brand-coffee " + labelOffset}>
        {label}
      </span>
    </span>
  );
}

function CartButton({ count }: { count: number }) {
  const locale = useLocale();
  const copy = SHARED_COPY[locale].accessibility;

  return (
    <Link
      href={SITE_ROUTES.cart}
      aria-label={count > 0 ? copy.cartWithItems(count) : copy.cart}
      className={`relative inline-flex bg-brand-coffee px-[15px] py-[13px] text-brand-cream ${FOCUS_RING}`}
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
        <path d="M2.5 3h2.2l2.6 12.4a1.8 1.8 0 0 0 1.8 1.4h8.8a1.8 1.8 0 0 0 1.8-1.4l1.6-7.4H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-[7px] -top-[7px] flex h-[19px] min-w-[19px] items-center justify-center border-[1.5px] border-brand-coffee bg-brand-gold px-1 text-[10.5px] font-bold leading-none text-brand-coffee">
          {count}
        </span>
      )}
    </Link>
  );
}

export default function Navbar() {
  const { cartCount } = useCart();
  const locale = useLocale();
  const copy = SHARED_COPY[locale];
  const pathname = usePathname();
  const pathnameWithoutLocale = stripLocaleFromPathname(pathname);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navItems = [
    { href: "/kaffe", label: copy.nav.coffee },
    { href: "/shop", label: copy.nav.shop, hasMenu: true },
    { href: "/origen", label: copy.nav.origin },
    { href: "/about", label: copy.nav.about },
  ];
  const shopMenu = [
    {
      heading: copy.shopMenu.byQuality,
      links: [
        { label: copy.shopMenu.mountain, href: "/shop" },
        { label: copy.shopMenu.special, href: "/shop" },
      ],
    },
    {
      heading: copy.shopMenu.byFormat,
      links: [
        { label: copy.shopMenu.wholeBean, href: "/shop" },
        { label: copy.shopMenu.ground, href: "/shop" },
      ],
    },
  ];

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathnameWithoutLocale.startsWith("/admin")) return null;

  return (
    <>
      <nav
        className="sticky top-0 z-50 bg-brand-cream"
        onMouseLeave={() => setIsMenuOpen(false)}
      >
        {/* 1) announcement bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 bg-brand-coffee px-4 py-2.5 text-center text-brand-cream sm:gap-x-[26px]">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
            {copy.announcement}
          </span>
        </div>

        {/* 2) main nav */}
        <div
          className={`container-frame flex items-center gap-4 motion-safe:transition-all lg:gap-[34px] ${
            scrolled ? "py-3" : "pb-5 pt-[22px]"
          }`}
        >
          {/* mobile: hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label={copy.accessibility.openMenu}
            className={`flex h-9 w-9 items-center justify-center text-brand-coffee lg:hidden ${FOCUS_RING}`}
          >
            <Menu size={22} />
          </button>

          {/* logo */}
          <Link
            href={SITE_ROUTES.home}
            onMouseEnter={() => setIsMenuOpen(false)}
            aria-label={copy.accessibility.homeLink + " · Kaffe Guatilla"}
            className={`flex shrink-0 items-center ${FOCUS_RING}`}
          >
            <Logo small={scrolled} label={copy.accessibility.homeLink} />
          </Link>

          {/* left optical spacer */}
          <div className="hidden flex-1 lg:block" />

          {/* center: links */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {navItems.map((item) => {
              const active =
                pathnameWithoutLocale === item.href ||
                pathnameWithoutLocale.startsWith(`${item.href}/`);
              const cls = `${FOCUS_RING} block px-4 py-2.5 font-heading text-[17px] font-semibold motion-safe:transition-colors ${
                active
                  ? "-rotate-1 bg-brand-coffee text-brand-cream"
                  : "text-brand-coffee hover:bg-brand-gold hover:text-brand-coffee"
              }`;
              return item.hasMenu ? (
                <div key={item.label} onMouseEnter={() => setIsMenuOpen(true)}>
                  <Link href={item.href} className={cls}>
                    {item.label}
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setIsMenuOpen(false)}
                  className={cls}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* right optical spacer */}
          <div className="hidden flex-1 lg:block" />

          {/* right: actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <button
              type="button"
              aria-label={copy.accessibility.search}
              className={`p-1 text-brand-coffee transition-colors hover:text-brand-terracotta ${FOCUS_RING}`}
            >
              <Search size={18} strokeWidth={1.8} />
            </button>
            <LanguageSwitcher />
            <CartButton count={cartCount} />
          </div>

          {/* mobile: cart */}
          <div className="ml-auto lg:hidden">
            <CartButton count={cartCount} />
          </div>
        </div>

        {/* desktop: butikk mega-menu */}
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full z-50 hidden border-t-[3px] border-dashed border-brand-coffee/30 bg-brand-cream pb-8 pt-6 lg:block">
            <div className="container-frame lg:flex lg:gap-9">
              <div className="flex flex-1 gap-12">
                {shopMenu.map((col) => (
                  <div key={col.heading}>
                    <p className="mb-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-coffee/45">
                      {col.heading}
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {col.links.map((l) => (
                        <Link
                          key={l.label}
                          href={l.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={`text-[13px] font-medium text-brand-coffee transition-colors hover:text-brand-terracotta ${FOCUS_RING}`}
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/shop"
                onClick={() => setIsMenuOpen(false)}
                className={`flex min-h-[170px] w-[320px] shrink-0 -rotate-1 flex-col justify-between border-[1.5px] border-dashed border-white/60 bg-brand-coffee px-[22px] py-5 text-brand-cream ${FOCUS_RING}`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                    {copy.shopMenu.new}
                  </span>
                  <h3 className="mt-2 font-heading text-[22px] font-bold">
                    {copy.shopMenu.product}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-brand-cream/80">
                    {copy.shopMenu.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em]">
                  {copy.shopMenu.cta}
                  <ChevronRight size={14} strokeWidth={2.4} />
                </span>
              </Link>
            </div>
          </div>
        )}

        {/* 3) textile band from the packaging identity */}
        <div className="brand-textile-band h-4 w-full" aria-hidden="true" />
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
