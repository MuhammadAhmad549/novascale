export const Textarea = ({ 
  label,
  error, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-white mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:border-cyan-400 focus:bg-white/10 focus:ring-1 focus:ring-cyan-400/50 resize-none ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-pink-400">{error}</p>
      )}
    </div>
  );
};

export default Textarea;
