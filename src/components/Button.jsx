import './Button.css';

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button className={`btn btn-${variant} btn-${size} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ButtonGroup({ children, className = '' }) {
  return <div className={`button-group ${className}`}>{children}</div>;
}
