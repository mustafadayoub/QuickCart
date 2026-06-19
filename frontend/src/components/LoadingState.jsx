const LoadingState = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
    <div className="w-8 h-8 border border-gray-200 border-t-gold rounded-full animate-spin" />
    <p className="text-xs tracking-luxury uppercase text-gray-400">{message}</p>
  </div>
);

export default LoadingState;
