import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <section className="py-12 md:py-16">
      <div className="container-wide">
        <div className="card mx-auto w-full max-w-3xl overflow-hidden p-6 text-center md:p-10">
          <h1 className="mb-4 break-words text-[length:var(--h1-size)] font-semibold text-[var(--text-primary)]">
            {t("title")}
          </h1>

          <p className="mx-auto mb-8 max-w-prose break-words text-[length:var(--body-large-size)] leading-8 text-[var(--text-secondary)]">
            {t("description")}
          </p>

          <button
            type="button"
            className="primary-button inline-flex max-w-full items-center justify-center whitespace-normal text-center"
          >
            {t("button")}
          </button>
        </div>
      </div>
    </section>
  );
}