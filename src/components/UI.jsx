export function Button({ children, variant = 'primary', size = 'md', disabled = false, ...props }) {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size !== 'md' ? `btn-${size}` : '';
  
  return (
    <button
      className={`${baseClass} ${variantClass} ${sizeClass}`.trim()}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, header, footer }) {
  return (
    <div className="card">
      {header && <div className="card-header">{header}</div>}
      {children && <div className="card-body">{children}</div>}
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

export function Badge({ children, variant = 'primary' }) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}

export function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export function ListItem({ icon, label, description }) {
  return (
    <li className="list-item">
      {icon && <div className="list-item-icon">{icon}</div>}
      <div className="list-item-content">
        {label && <div className="list-item-label">{label}</div>}
        {description && <div className="list-item-description">{description}</div>}
      </div>
    </li>
  );
}
