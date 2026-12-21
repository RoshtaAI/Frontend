"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "en" ? "ar" : "en";

  function changeLanguage() {
    router.replace(pathname, { locale: nextLocale });
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={changeLanguage}
      aria-label={locale === "en" ? "Switch language to Arabic" : "Switch language to English"}
      className="inline-flex min-h-[var(--target-min,44px)] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-soft)] bg-[var(--bg-card)] px-3.5 py-2 text-[length:var(--body-small-size)] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-selected)] hover:bg-[var(--nav-active-bg)] hover:text-[var(--nav-active-text)] active:scale-[0.98]"
    >
      {locale === "en" ? "العربية" : "English"}
    </button>
  );
}