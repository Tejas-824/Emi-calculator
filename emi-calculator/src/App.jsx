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
  const interestPct = result ? (result.interest / result.total) * 100 : 0;

  return (
    <main className="page">
      <section className="left">
        <h1>
          What will this loan <em>really</em> cost?
        </h1>
        <Field label="I want to borrow" unit="₹" value={form.amount}
          onChange={update("amount")} error={errors.amount} hint="Principal amount" />
        <Field label="at an interest of" unit="% a year" value={form.rate}
          onChange={update("rate")} error={errors.rate} hint="Yearly rate" />
        <Field label="and pay it back in" unit="years" value={form.years}
          onChange={update("years")} error={errors.years} hint="Loan tenure" />
      </section>

      <section className="right">
        {result ? (
          <>
            <p className="small">You pay every month</p>
            <p className="big">{inr(result.emi)}</p>

            <div className="split">
              <div className="principal" />
              <div className="interest" style={{ width: interestPct + "%" }} />
            </div>

            <dl>
              <dt>Total interest</dt>
              <dd>{inr(result.interest)}</dd>
              <dt>Total payment</dt>
              <dd>{inr(result.total)}</dd>
            </dl>
          </>
        ) : (
          <p className="small">Fix the highlighted fields to see your EMI.</p>
        )}
      </section>
    </main>
  );
}