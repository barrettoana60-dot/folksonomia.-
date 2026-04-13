export default function SectionCard({ title, subtitle, actions, children, className = '' }) {
  return (
    <section className={`glass-card ${className}`.trim()}>
      {(title || subtitle || actions) && (
        <header className="section-card-header">
          <div>
            {title ? <h2 className="section-title">{title}</h2> : null}
            {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
          </div>
          {actions ? <div className="section-actions">{actions}</div> : null}
        </header>
      )}
      <div>{children}</div>
    </section>
  );
}
