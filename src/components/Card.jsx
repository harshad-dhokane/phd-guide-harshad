import './Card.css';

export function Card({ children, className = '', variant = 'default', ...props }) {
  return (
    <div className={`card card-${variant} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`card-header ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }) {
  return <div className={`card-body ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`card-footer ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '', as: Component = 'h3' }) {
  return <Component className={`card-title ${className}`}>{children}</Component>;
}

export function CardSubtitle({ children, className = '' }) {
  return <p className={`card-subtitle ${className}`}>{children}</p>;
}
