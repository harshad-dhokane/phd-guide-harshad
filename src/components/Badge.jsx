import './Badge.css';

export function Badge({ children, variant = 'default', size = 'md', className = '', ...props }) {
  return (
    <span className={`badge badge-${variant} badge-${size} ${className}`} {...props}>
      {children}
    </span>
  );
}

export function BadgeGroup({ children, className = '' }) {
  return <div className={`badge-group ${className}`}>{children}</div>;
}
