export default function FeatureGrid({ features }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon: Icon, title, text, tag }) => (
        <article
          key={title}
          className="rounded-xl border border-black/[0.03] bg-[#fffaf9] p-5 soft-shadow transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient text-white">
            <Icon size={17} strokeWidth={2} />
          </div>
          <h3 className="text-sm font-extrabold">{title}</h3>
          <p className="mt-2 text-xs leading-5 text-muted">{text}</p>
          {tag && (
            <span className="mt-3 inline-flex rounded bg-[#f5efed] px-2 py-1 text-[8px] text-[#7e7571]">
              {tag}
            </span>
          )}
        </article>
      ))}
    </div>
  );
}