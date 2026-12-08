# EMI Calculator

Small loan EMI calculator built with React (Vite).

## Features
- Inputs: loan amount, interest rate, tenure in years
- Validation with inline error messages
- Shows monthly EMI, total interest and total payment

## Run
npm install
npm run dev

## Formula
EMI = P × r × (1+r)^n / ((1+r)^n − 1)
P = principal, r = monthly rate, n = months

## Notes
- Zero interest is handled separately (EMI = P / n)
- Allowed ranges: ₹10,000 to ₹10 crore, 1% to 40%, 1 to 30 years