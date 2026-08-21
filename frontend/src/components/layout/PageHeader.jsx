export default function PageHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-stack-sm border-b border-outline-variant pb-stack-sm mb-stack-lg">
      <div>
        <h2 className="font-headline-md text-headline-md font-semibold text-primary">{title}</h2>
        {description && (
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  )
}
