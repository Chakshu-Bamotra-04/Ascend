export default function PageHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
      <div>
        <h1 className="heading text-2xl md:text-3xl">{title}</h1>
        {description && <p className="text-white/60 mt-1.5 text-sm">{description}</p>}
      </div>
      {action}
    </div>
  );
}
