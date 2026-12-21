import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function AboutPage() {
  const t = useTranslations("AboutPage");

  return (
    <section className="py-12 md:py-16">
      <div className="container-medium">
        <div className="card p-6 text-center md:p-10">
          <h1 className="mb-4 text-[length:var(--h1-size)] font-semibold text-[var(--text-primary)]">
            {t("title")}
          </h1>

          <p className="mb-8 text-[length:var(--body-large-size)] leading-8 text-[var(--text-secondary)]">
            {t("description")}
          </p>

          <Link
            href="/"
            prefetch={false}
            className="primary-button inline-flex items-center justify-center"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}