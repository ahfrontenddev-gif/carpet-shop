type ContentPageProps = { title: string; description?: string; children?: React.ReactNode };

export default function ContentPage({ title, description, children }: ContentPageProps) {
  return (
    <section className="container min-h-[55vh] py-16 md:py-24">
      <p className="mb-3 text-sm font-semibold text-[var(--color-gold)]">قالی‌خانه</p>
      <h1 className="mb-4 text-3xl font-black text-[var(--color-forest)] md:text-4xl">{title}</h1>
      {description && <p className="mb-10 max-w-2xl leading-8 text-stone-600">{description}</p>}
      {children}
    </section>
  );
}
