function TextField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  required = false,
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-base font-semibold text-slate-950">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-md border px-4 py-3.5 text-base outline-none transition placeholder:text-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${
          error ? "border-red-400" : "border-slate-300"
        }`}
      />
      {error && <p className="text-sm font-medium text-red-500">{error}</p>}
    </div>
  );
}

export default TextField;
