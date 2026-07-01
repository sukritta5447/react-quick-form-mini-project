function TextArea({ label, name, value, onChange, placeholder }) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-base font-semibold text-slate-950">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="4"
        className="w-full resize-y rounded-md border border-slate-300 px-4 py-3.5 text-base outline-none transition placeholder:text-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
      />
    </div>
  );
}

export default TextArea;
