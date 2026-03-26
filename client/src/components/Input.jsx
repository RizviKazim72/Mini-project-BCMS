/**
 * Input Component - Text input with consistent styling
 * Supports different states: default, error, disabled, loading
 */
const Input = ({
  label,
  type = 'text',
  placeholder = '',
  error = '',
  disabled = false,
  value,
  onChange,
  className = '',
  name,
  required = false,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-200 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-4 py-2.5 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-300/40'
            : 'border-slate-600 focus:border-sky-400 focus:ring-sky-400/30'
        } ${disabled ? 'bg-slate-800/60 cursor-not-allowed text-slate-500' : 'bg-slate-900/70 text-slate-100 placeholder:text-slate-500'} ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1.5">{error}</p>}
    </div>
  );
};

export default Input;
