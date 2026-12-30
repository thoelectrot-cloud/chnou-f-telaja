// One question with a row of choices. Only one can be selected.
export default function ChipGroup({ question, options, value, onChange }) {
  return (
    <fieldset className="chip-group">
      <legend>{question}</legend>
      <div className="chip-group__row">
        {options.map((option) => (
          <button key={option.value} type="button" className="chip" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
