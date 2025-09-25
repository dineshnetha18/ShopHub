const LoadingSpinner = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-20 w-20',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <div
          className={`animate-spin rounded-full border-4 border-luxury-gray border-t-brand-accent ${sizeClasses[size]}`}
        />
        <div
          className={`absolute inset-0 animate-ping rounded-full border-2 border-brand-accent/30 ${sizeClasses[size]}`}
          style={{ animationDuration: '2s' }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;