"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  FiClock,
  FiChevronDown,
  FiMail,
  FiMenu,
  FiMapPin,
  FiPhoneCall,
  FiSearch,
  FiX,
} from "react-icons/fi";
// Festival/launch top banner — re-enable by uncommenting this import and its
// usage below once there's real content ready in src/data/campaigns.js.
// import AnnouncementBar from "@/components/common/AnnouncementBar";
import HeaderSearchModal from "@/components/common/HeaderSearchModal";
import CompanyLogoMedia from "@/components/common/CompanyLogoMedia";
// Festival diya beside the logo - on hold; uncomment together with the
// festival entries in src/data/campaigns.js.
// import FestiveMark from "@/components/common/FestiveMark";
import RailUtilityDock from "@/components/common/RailUtilityDock";
import { getUpcomingWebinarsCount } from "@/data/webinars";
import { siteConfig } from "@/data/siteConfig";
import ProductProfileDownloadButton from "@/components/common/ProductProfileDownloadButton";
import { SOCIAL_BRANDS, socialBrandStyle } from "@/components/common/socialBrands";

const noSubscription = () => () => {};
const hasUpcomingWebinars = () => getUpcomingWebinarsCount() > 0;

// The "Live" tag beside Webinars while any are still to come. Decided in the
// browser: the page's HTML can be weeks old, and one that disagreed with
// today's date would make React draw the whole page again.
function WebinarsLiveTag({ className = "" }) {
  const show = useSyncExternalStore(noSubscription, hasUpcomingWebinars, () => false);
  if (!show) return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-[#E63946] px-2 py-0.5 text-[10px] font-bold uppercase text-parchment ${className}`}>
      <span className="size-1.5 animate-pulse rounded-full bg-parchment" />
      Live
    </span>
  );
}

function getNavHref(item) {
  return item.href || "#";
}

function isNavActive(item, pathname) {
  if (item.href && item.href !== "/" && pathname.startsWith(item.href)) {
    return true;
  }

  if (item.href === "/" && pathname === "/") {
    return true;
  }

  return item.children?.some((child) => pathname.startsWith(child.href));
}

function NavLabel({ item, mobile = false, child = false }) {
  if (!item.logo) {
    return item.label;
  }

  // `child` = an entry inside a dropdown / mobile submenu, sized to its text rows.
  const size = child ? "h-6 w-24" : mobile ? "h-8 w-36" : "h-6 w-24 xl:h-7 xl:w-28";

  return (
    <span className={`relative block rounded-md ${size}`}>
      <Image
        alt={item.label}
        className={`object-contain ${child ? "object-left" : ""}`}
        fill
        loading="eager"
        sizes={child ? "96px" : mobile ? "144px" : "112px"}
        src={item.logo}
      />
    </span>
  );
}

/**
 * Segmented pill in the footer's social theme: white tiles with brand-colour
 * logos, rounded at both ends of the row; the hovered tile grows 10% and fills
 * with its brand colour (colours from socialBrands.js). `compact` is the
 * smaller size that shares the email/phone row on phones. The caller passes
 * the display classes, so each copy can show at its own breakpoint.
 */
function SocialTiles({ className = "", compact = false, links }) {
  const tileSize = compact ? "size-[22px] text-[11px]" : "h-8 w-9 text-sm";

  return (
    <div aria-label="Social media links" className={`items-center ${compact ? "gap-0.5" : "gap-1"} ${className}`}>
      {links.map((item, index) => {
        const Icon = item.icon;
        const edge =
          index === 0 ? "rounded-l-2xl" : index === links.length - 1 ? "rounded-r-2xl" : "";

        return (
          <a
            aria-label={item.label}
            className={`group relative isolate inline-flex ${tileSize} items-center justify-center overflow-hidden rounded bg-white shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] transition duration-200 ease-in-out hover:z-10 hover:scale-110 focus-visible:z-10 focus-visible:scale-110 focus-visible:outline-none ${edge}`}
            href={item.href}
            key={item.label}
            rel="noopener noreferrer"
            style={socialBrandStyle(item)}
            target="_blank"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-200 ease-in-out [background:var(--social-fill)] group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <Icon
              aria-hidden="true"
              className="text-[color:var(--social-color)] transition-colors duration-200 ease-in-out group-hover:text-white group-focus-visible:text-white"
            />
          </a>
        );
      })}
    </div>
  );
}

export default function Header() {
  const { company, contact, navigation, socials } = siteConfig;
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openMobileItem, setOpenMobileItem] = useState(null);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const headerRef = useRef(null);
  const headerSpacerHeightRef = useRef(124);
  const topLinks = [
    { label: "Our Story", href: "/our-story" },
    { label: "Service", href: "/service" },
    { label: "Careers", href: "/careers" },
  ];
  const mainNavigation = navigation.filter(
    (item) => !["About Us", "Service", "Careers"].includes(item.label)
  );
  // The floating widgets sit above the header, so they cover the mobile
  // menu's submenu toggles. Flag the open menu on <body> and let CSS hide them.
  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  const productProfileUrl = "/assets/productProfile/Inkarp_product_profile_2026.pdf";

  const socialLinks = Object.entries(socials)
    .filter(([name]) => SOCIAL_BRANDS[name])
    .map(([name, href]) => ({ ...SOCIAL_BRANDS[name], href }));

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileItem(null);
  };

  useEffect(() => {
   
    const TOP_ENTER = 10;
    const TOP_EXIT = 40;
    
    const DIRECTION_TOLERANCE = 30;

    let lastScrollY = window.scrollY;
    let anchorScrollY = window.scrollY;
    let committedDirection = null; // 'up' | 'down' | null
    let atTop = window.scrollY <= TOP_ENTER;
    let pagePath = window.location.pathname;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isNewPage = window.location.pathname !== pagePath;
      pagePath = window.location.pathname;
      atTop = atTop ? currentScrollY <= TOP_EXIT : currentScrollY <= TOP_ENTER;
      setIsAtTop(atTop);

      if (atTop) {
        setIsHeaderVisible(true);
        committedDirection = null;
        anchorScrollY = currentScrollY;
        lastScrollY = currentScrollY;
        return;
      }

      // A new page that opens part-way down (a link to its product list, the
      // back button) starts with the header showing: that jump is not the
      // visitor scrolling.
      if (isNewPage) {
        setIsHeaderVisible(true);
        committedDirection = null;
        anchorScrollY = currentScrollY;
        lastScrollY = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (delta === 0) return;

      const direction = delta > 0 ? "down" : "up";

      if (direction !== committedDirection) {
        // Direction just reversed - start measuring fresh from here instead
        // of acting immediately, so a brief wiggle can't flip visibility.
        committedDirection = direction;
        anchorScrollY = currentScrollY;
        return;
      }

      if (Math.abs(currentScrollY - anchorScrollY) > DIRECTION_TOLERANCE) {
        setIsHeaderVisible(direction === "up");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const shouldShowHeader = isHeaderVisible || isMenuOpen || isSearchOpen;

  // Publishes the header's real visible height for sticky children while a
  // stable spacer keeps the fixed header from moving page content on scroll.
  useLayoutEffect(() => {
    const node = headerRef.current;
    if (!node) return undefined;

    let frameId;
    const updateOffset = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const height = Math.round(node.getBoundingClientRect().height);
        const visibleHeight = shouldShowHeader ? height : 0;

        if (isAtTop && height > 0) {
          headerSpacerHeightRef.current = height;
          document.documentElement.style.setProperty("--header-spacer", `${height}px`);
        } else if (!document.documentElement.style.getPropertyValue("--header-spacer")) {
          document.documentElement.style.setProperty(
            "--header-spacer",
            `${headerSpacerHeightRef.current}px`
          );
        }

        document.documentElement.style.setProperty("--header-offset", `${visibleHeight}px`);
        // The product filters hide and show along with the header on small screens.
        document.documentElement.toggleAttribute("data-header-hidden", !shouldShowHeader);
      });
    };

    updateOffset();

    window.addEventListener("load", updateOffset);
    window.addEventListener("resize", updateOffset);

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateOffset)
      : null;
    resizeObserver?.observe(node);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("load", updateOffset);
      window.removeEventListener("resize", updateOffset);
      resizeObserver?.disconnect();
    };
  }, [isAtTop, shouldShowHeader]);

  return (
    <>
      {/* Archivo semi-condensed, the headings' face, for everything in the header
          (top bar, navigation, dropdowns, buttons, phone menu). The search
          window opens in a portal outside the header, so it keeps Roboto. */}
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 font-display [font-stretch:88%] shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition-transform duration-300 ease-out will-change-transform ${shouldShowHeader ? "translate-y-0" : "-translate-y-full"
          }`}
      >
      {/* <AnnouncementBar collapsed={!(isAtTop || isMenuOpen || isSearchOpen)} /> */}
      <div
        className={`overflow-hidden bg-red-50 text-ink transition-[max-height,opacity] duration-300 ease-out ${isAtTop || isMenuOpen || isSearchOpen
            ? "max-h-40 opacity-100"
            : "max-h-0 opacity-0"
          }`}
      >
        <div className="mx-auto flex max-w-[1480px] flex-col gap-3 px-4 py-3 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[11px] text-ink-soft sm:gap-x-6 sm:text-xs">
            <Link
              className="inline-flex items-center gap-1 transition hover:text-red hover:underline sm:gap-2"
              href={`mailto:${contact.email}`}
            >
              <FiMail className="text-red" />
              {contact.email}
            </Link>
            <a
              className="inline-flex items-center gap-1 transition hover:text-red hover:underline sm:gap-2"
              href={`tel:${contact.phone}`}
            >
              <FiPhoneCall className="text-red" />
              {contact.phone}
            </a>
            {/* On phones the icons join this row, smaller, instead of taking a row of their own. */}
            <SocialTiles className="ml-auto flex sm:hidden" compact links={socialLinks} />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-xs">
            <nav aria-label="Quick links" className="flex flex-wrap items-center gap-1">
              {topLinks.map((link) => (
                <Link
                  className="group/top relative inline-flex items-center overflow-hidden whitespace-nowrap px-1 py-1 sm:px-2"
                  href={link.href}
                  key={link.href}
                >
                  <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#D5BDA2]/40 transition-transform duration-300 delay-[60ms] group-hover/top:scale-y-100 group-hover/top:delay-0" />
                  <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/25 transition-transform duration-300 delay-[40ms] group-hover/top:scale-y-100 group-hover/top:delay-[20ms]" />
                  <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/10 transition-transform duration-300 delay-[20ms] group-hover/top:scale-y-100 group-hover/top:delay-[40ms]" />
                  <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#BE0010]/15 transition-transform duration-300 delay-0 group-hover/top:scale-y-100 group-hover/top:delay-[60ms]" />

                  <span className="relative z-10 block overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block scale-y-0 text-red transition-transform duration-300 delay-[60ms] group-hover/top:scale-y-100"
                    >
                      {link.label}
                    </span>
                    <span className="block text-ink-soft transition-transform duration-300 delay-[60ms] group-hover/top:scale-y-0 group-hover/top:delay-0">
                      {link.label}
                    </span>
                  </span>
                </Link>
              ))}
            </nav>
            <div className="hidden h-5 w-px bg-ink/15 sm:block" />
            <SocialTiles className="hidden sm:flex" links={socialLinks} />
          </div>
        </div>
      </div>

      <div className="bg-parchment">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="relative flex min-h-20 items-center gap-4">
            <Link
              aria-label={`${company.name} home`}
              className="relative flex h-14 w-40 shrink-0 items-center rounded-lg p-1.5 sm:h-16 sm:w-56 lg:w-40 xl:w-48 2xl:w-56"
              href="/"
              onClick={closeMenu}
            >
              <CompanyLogoMedia
                alt={`${company.name} logo`}
                className="object-contain"
                priority
                sizes="240px"
                src={company.logo}
              />
              {/* <FestiveMark /> */}
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden min-w-0 flex-1 lg:block"
            >
              <ul className="flex items-center justify-center gap-0 2xl:gap-1">
                {mainNavigation.map((item) => {
                  const active = isNavActive(item, pathname);

                  return (
                    <li className="group/nav relative" key={item.label}>
                      <Link
                        className="relative flex h-11 items-center gap-1 overflow-hidden whitespace-nowrap px-1 text-xs xl:px-1.5 xl:text-sm 2xl:px-2.5 2xl:text-base"
                        href={getNavHref(item)}
                      >
                        <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#D5BDA2]/40 transition-transform duration-300 delay-[60ms] group-hover/nav:scale-y-100 group-hover/nav:delay-0" />
                        <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/25 transition-transform duration-300 delay-[40ms] group-hover/nav:scale-y-100 group-hover/nav:delay-[20ms]" />
                        <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/10 transition-transform duration-300 delay-[20ms] group-hover/nav:scale-y-100 group-hover/nav:delay-[40ms]" />
                        <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#BE0010]/15 transition-transform duration-300 delay-0 group-hover/nav:scale-y-100 group-hover/nav:delay-[60ms]" />

                        <span className="relative z-10 flex items-center gap-1">
                          {item.logo ? (
                            <NavLabel item={item} />
                          ) : (
                            <span className="relative block overflow-hidden">
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 block scale-y-0 text-red transition-transform duration-300 delay-[60ms] group-hover/nav:scale-y-100"
                              >
                                {item.label}
                              </span>
                              <span
                                className={`block transition-transform duration-300 delay-[60ms] group-hover/nav:scale-y-0 group-hover/nav:delay-0 ${active ? "text-red" : "text-ink-soft"
                                  }`}
                              >
                                {item.label}
                              </span>
                            </span>
                          )}
                          {item.children ? (
                            <FiChevronDown
                              className={`text-base transition group-hover/nav:rotate-180 ${active ? "text-red" : "text-ink-soft"
                                }`}
                            />
                          ) : null}
                        </span>
                      </Link>

                      {item.children ? (
                        <div className="invisible absolute left-1/2 top-full min-w-72 -translate-x-1/2 pt-3 opacity-0 transition group-hover/nav:visible group-hover/nav:opacity-100">
                          <div className="rounded-lg border border-line-light bg-parchment p-2 shadow-[0_24px_60px_rgba(15,23,42,0.14)]">
                            {item.children.map((child) => (
                              <Link
                                className="group/child relative flex items-center justify-between gap-2 overflow-hidden rounded-md px-4 py-3 text-sm font-medium"
                                href={child.href}
                                key={child.label}
                              >
                                <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#D5BDA2]/40 transition-transform duration-300 delay-[60ms] group-hover/child:scale-y-100 group-hover/child:delay-0" />
                                <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/25 transition-transform duration-300 delay-[40ms] group-hover/child:scale-y-100 group-hover/child:delay-[20ms]" />
                                <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#F67A45]/10 transition-transform duration-300 delay-[20ms] group-hover/child:scale-y-100 group-hover/child:delay-[40ms]" />
                                <span className="pointer-events-none absolute inset-0 scale-y-0 bg-[#BE0010]/15 transition-transform duration-300 delay-0 group-hover/child:scale-y-100 group-hover/child:delay-[60ms]" />

                                {child.logo ? (
                                  <span className="relative z-10">
                                    <NavLabel child item={child} />
                                  </span>
                                ) : (
                                  <span className="relative z-10 block overflow-hidden">
                                    <span
                                      aria-hidden="true"
                                      className="absolute inset-0 block scale-y-0 text-red transition-transform duration-300 delay-[60ms] group-hover/child:scale-y-100"
                                    >
                                      {child.label}
                                    </span>
                                    <span className="block text-ink-soft transition-transform duration-300 delay-[60ms] group-hover/child:scale-y-0 group-hover/child:delay-0">
                                      {child.label}
                                    </span>
                                  </span>
                                )}

                                {child.label === "Webinars" ? <WebinarsLiveTag className="relative z-10" /> : null}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ml-auto hidden shrink-0 items-stretch gap-2 lg:flex xl:gap-3 2xl:gap-4">

              <div className="mx-3 hidden w-px bg-zinc-200 xl:block 2xl:mx-6" />
              <button
                aria-label="Search products and blogs"
                className="inline-flex h-12 w-12 items-center justify-center text-2xl text-[#071f3d] transition hover:text-rose-700"
                onClick={() => setIsSearchOpen(true)}
                type="button"
              >
                <FiSearch />
              </button>

              <RailUtilityDock placement="header" />

              <ProductProfileDownloadButton href={productProfileUrl} variant="full" />
            </div>

            <div className="ml-auto flex items-center gap-2 lg:hidden">
              {/* Small laptops at 125-150% display scaling land here (under 1024px),
                  so keep notifications and last-viewed reachable from tablet width up. */}
              <div className="hidden md:flex">
                <RailUtilityDock placement="header" />
              </div>

              <ProductProfileDownloadButton href={productProfileUrl} variant="icon" />

              <button
                aria-label="Search products and blogs"
                className="inline-flex size-11 items-center justify-center rounded-lg border border-line-light bg-parchment text-xl text-ink-soft transition hover:border-rose-300 hover:text-rose-700"
                onClick={() => setIsSearchOpen(true)}
                type="button"
              >
                <FiSearch />
              </button>

              <button
                aria-expanded={isMenuOpen}
                aria-label="Toggle menu"
                className="inline-flex size-11 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-2xl text-rose-700 transition hover:bg-rose-100"
                onClick={() => setIsMenuOpen((current) => !current)}
                type="button"
              >
                {isMenuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-[1480px] border-t border-line-light bg-parchment p-3 shadow-[0_18px_55px_rgba(15,23,42,0.10)] lg:hidden"
        >
          <ul className="space-y-1">
            {mainNavigation.map((item) => {
              const isOpen = openMobileItem === item.label;
              const active = isNavActive(item, pathname);

              return (
                <li key={item.label}>
                  <div className="flex items-center gap-2">
                    <Link
                      className={`flex min-h-12 flex-1 items-center rounded-lg px-3 text-base font-medium whitespace-nowrap transition ${active
                          ? "border border-rose-200 bg-rose-50 text-rose-700"
                          : "text-ink hover:bg-parchment-alt hover:text-red"
                        }`}
                      href={getNavHref(item)}
                      onClick={item.children ? undefined : closeMenu}
                    >
                      <NavLabel item={item} mobile />
                    </Link>

                    {item.children ? (
                      <button
                        aria-expanded={isOpen}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="inline-flex size-12 items-center justify-center rounded-lg border border-line-light text-ink-soft"
                        onClick={() =>
                          setOpenMobileItem(isOpen ? null : item.label)
                        }
                        type="button"
                      >
                        <FiChevronDown
                          className={`text-lg transition ${isOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                    ) : null}
                  </div>

                  {item.children && isOpen ? (
                    <div className="mt-1 space-y-1 border-l border-line-light pl-4">
                      {item.children.map((child) => (
                        <Link
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-3 text-sm font-medium text-ink-soft transition hover:bg-parchment-alt hover:text-red"
                          href={child.href}
                          key={child.label}
                          onClick={closeMenu}
                        >
                          {child.logo ? <NavLabel child item={child} /> : child.label}
                          {child.label === "Webinars" ? <WebinarsLiveTag /> : null}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          {/* Our Story, Service, Careers otherwise only live in the top
              utility bar, which collapses on scroll — surface them here too so
              they stay reachable on mobile no matter where you've scrolled. */}
          <div className="mt-3 border-t border-line-light pt-3">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wide text-ink-soft">More</p>
            <ul className="mt-1 space-y-1">
              {topLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-soft transition hover:bg-parchment-alt hover:text-red"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-ink-soft transition hover:bg-parchment-alt hover:text-red"
                  href={`tel:${contact.phone}`}
                >
                  <FiPhoneCall className="text-red" />
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </nav>
      ) : null}

      <HeaderSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
      </header>
      <div
        aria-hidden="true"
        className="shrink-0"
        style={{ height: "var(--header-spacer, 124px)" }}
      />
    </>
  );
}
