"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
// import ThemeToggle from "./ThemeToggle"; // Disabled for MVP (Light Mode only)

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();

  const isHome = pathname === "/" || /^\/(ar|en)\/?$/.test(pathname);
  const isAbout = /\/about\/?$/.test(pathname);

  return (
    <header className="sticky top-0 z-10 h-[var(--navbar-height)] border-b border-[var(--border-navbar)] bg-[var(--bg-navbar)]">
      <nav
        aria-label="Primary"
        className="container-custom flex h-full items-center justify-between gap-4"
      >
        {/* Brand Lockup */}
        <Link
          href="/"
          prefetch={false}
          className="inline-flex shrink-0 items-center rounded-[var(--radius-sm)]"
        >
          <Image
            src="/images/brand/roshta-logo-transparent-512x512.png"
            alt="Roshta Logo"
            width={160}
            height={50}
            priority
            className="no-mirror h-9 w-auto object-contain md:h-10"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            prefetch={false}
            aria-current={isHome ? "page" : undefined}
            className="text-[length:var(--body-small-size)] font-medium text-[var(--link)] transition-colors hover:text-[var(--link-hover)] hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-[var(--nav-active-text)]"
          >
            {t("home")}
          </Link>

          <Link
            href="/about"
            prefetch={false}
            aria-current={isAbout ? "page" : undefined}
            className="text-[length:var(--body-small-size)] font-medium text-[var(--link)] transition-colors hover:text-[var(--link-hover)] hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-[var(--nav-active-text)]"
          >
            {t("about")}
          </Link>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <LanguageSwitcher />
          {/* <ThemeToggle /> */}
        </div>
      </nav>
    </header>
  );
}