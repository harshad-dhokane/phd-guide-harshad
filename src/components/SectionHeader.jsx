import './SectionHeader.css';

export function SectionHeader({ title, subtitle, className = '' }) {
  return (
    <div className={`section-header ${className}`}>
      {title && <h1 className="section-title">{title}</h1>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`page-header ${className}`}>
      <div className="page-header-content">
        {title && <h1 className="page-title">{title}</h1>}
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  );
}
