export default function Field({ label, value, onChange, error, unit, hint }) {
  return (
    <label className="field">
      <span className="label">{label}</span>
      <div className={error ? "row bad" : "row"}>
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="unit">{unit}</span>
      </div>
      <small className={error ? "bad" : ""}>{error || hint}</small>
    </label>
  );
}