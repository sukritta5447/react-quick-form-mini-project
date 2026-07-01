function RadioGroup({ label, name, options, value, onChange, error }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {options.map((movie) => (
        <label key={movie.title}>
          <input
            type="radio"
            name={name}
            value={movie.title}
            checked={value === movie.title}
            onChange={onChange}
          />
          {movie.title} ({movie.year}) Director: {movie.director}
        </label>
      ))}
      {error && <p>{error}</p>}
    </fieldset>
  );
}

export default RadioGroup;
