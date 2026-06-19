const PageHeader = ({ label, title, subtitle, align = 'left' }) => (
  <div className={`page-header ${align === 'center' ? 'text-center' : ''}`}>
    {label && (
      <span className="page-header-label">{label}</span>
    )}
    <h1 className="page-header-title">{title}</h1>
    {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
  </div>
);

export default PageHeader;
