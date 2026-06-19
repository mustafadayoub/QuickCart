const FloatingInput = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  minLength,
}) => (
  <div className="relative pt-5">
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      minLength={minLength}
      placeholder=" "
      className="peer w-full bg-transparent border-0 border-b border-gray-300 py-3.5
                 text-gray-900 text-sm tracking-wide placeholder-transparent
                 focus:outline-none focus:border-charcoal focus:ring-0
                 transition-all duration-500 ease-out"
    />
    <label
      htmlFor={id}
      className="absolute left-0 top-7 text-sm tracking-wide text-gray-400
                 transition-all duration-500 ease-out pointer-events-none
                 peer-placeholder-shown:top-7 peer-placeholder-shown:text-sm
                 peer-focus:top-0 peer-focus:text-[10px] peer-focus:tracking-widest
                 peer-focus:uppercase peer-focus:text-charcoal
                 peer-[:not(:placeholder-shown)]:top-0
                 peer-[:not(:placeholder-shown)]:text-[10px]
                 peer-[:not(:placeholder-shown)]:tracking-widest
                 peer-[:not(:placeholder-shown)]:uppercase
                 peer-[:not(:placeholder-shown)]:text-gray-600"
    >
      {label}
    </label>
  </div>
);

export default FloatingInput;
