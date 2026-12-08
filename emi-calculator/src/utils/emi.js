// Reducing balance EMI (same method banks use):- P = loan, r = monthly rate, n = months
export function calcEmi(amount, yearlyRate, years) {
  const n = years * 12;
  const r = yearlyRate / 12 / 100;
  const emi =
    r === 0
      ? amount / n
      : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  return { emi, total, interest: total - amount };
}

export const inr = (n) =>
  n.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });