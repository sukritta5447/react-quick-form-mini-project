function RadioGroup({ label, name, options, value, onChange, error }) {
  return (
    <fieldset className="space-y-4">
      <legend className="text-base font-semibold text-slate-950">
        {label} <span className="text-red-500">*</span>
      </legend>
      <div className="space-y-5">
        {options.map((movie) => (
          <label key={movie.title} className="flex cursor-pointer items-start gap-3.5">
            <input
              type="radio"
              name={name}
              value={movie.title}
              checked={value === movie.title}
              onChange={onChange}
              className="mt-1 size-5 accent-purple-700"
            />
            <span>
              <span className="block text-base font-semibold text-slate-950">
                {movie.title} ({movie.year})
              </span>
              <span className="block text-base text-slate-600">
                Director: {movie.director}
              </span>
            </span>
          </label>
        ))}
      </div>
      {error && <p className="text-sm font-medium text-red-500">{error}</p>}
    </fieldset>
  );
}

export default RadioGroup;
