const LuxuryCard = ({ children, className = '', padding = true }) => (
  <div className={`card-luxury ${padding ? 'p-6 sm:p-8' : ''} ${className}`}>
    {children}
  </div>
);

export default LuxuryCard;
