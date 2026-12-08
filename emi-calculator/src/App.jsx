import { useState } from "react";
import Field from "./components/Field";
import { calcEmi, inr } from "./utils/emi";
import "./App.css";

const rules = {
  amount: { min: 10000, max: 100000000 },
  rate: { min: 1, max: 40 },
  years: { min: 1, max: 30 },
};

function check(key, value) {
  if (value === "") return "Required";
  const n = Number(value);
  const { min, max } = rules[key];
  if (isNaN(n) || n < min || n > max) return `Enter ${min} to ${max}`;
  return "";
}

export default function App() {
  const [form, setForm] = useState({ amount: "500000", rate: "9.5", years: "5" });

  const errors = {};
  for (const key in rules) errors[key] = check(key, form[key]);
  const isValid = Object.values(errors).every((e) => !e);

  const result = isValid
    ? calcEmi(Number(form.amount), Number(form.rate), Number(form.years))
    : null;

  const update = (key) => (value) => setForm({ ...form, [key]: value });

  return (
    <main className="page">
      <h1>Loan EMI</h1>

      <Field label="Loan amount" unit="₹" value={form.amount}
        onChange={update("amount")} error={errors.amount} />
      <Field label="Interest rate" unit="% a year" value={form.rate}
        onChange={update("rate")} error={errors.rate} />
      <Field label="Tenure" unit="years" value={form.years}
        onChange={update("years")} error={errors.years} />

      <hr />

      {result ? (
        <div className="result">
          <div className="emi">
            {inr(result.emi)} <span>/ month</span>
          </div>
          <p>Total interest <b>{inr(result.interest)}</b></p>
          <p>Total payment <b>{inr(result.total)}</b></p>
        </div>
      ) : (
        <p className="note">Fix the highlighted fields.</p>
      )}
    </main>
  );
}