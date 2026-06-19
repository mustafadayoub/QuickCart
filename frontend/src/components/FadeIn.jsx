const FadeIn = ({ children, delay = 0, className = '' }) => {
  const delayClass =
    delay === 100
      ? 'animate-delay-100'
      : delay === 200
        ? 'animate-delay-200'
        : delay === 300
          ? 'animate-delay-300'
          : delay === 400
            ? 'animate-delay-400'
            : '';

  return (
    <div className={`animate-fade-in ${delayClass} ${className}`}>
      {children}
    </div>
  );
};

export default FadeIn;
