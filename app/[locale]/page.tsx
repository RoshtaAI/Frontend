import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <section className="py-12 md:py-16">
      <div className="container-wide">
        <div className="card mx-auto max-w-3xl p-6 text-center md:p-10">
          <h1 className="mb-4 text-[length:var(--h1-size)] font-semibold text-[var(--text-primary)]">
            {t("title")}
          </h1>

          <p className="mb-8 text-[length:var(--body-large-size)] leading-8 text-[var(--text-secondary)]">
            {t("description")}
          </p>

          <button type="button" className="btn btn--primary">
            {t("button")}
          </button>
        </div>
      </div>
    </section>
  );
}