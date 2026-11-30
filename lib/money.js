export const money = (amount, rent = false) =>
  rent
    ? `₹${Number(amount).toLocaleString("en-IN")}`
    : amount >= 10000000
      ? `₹${(amount / 10000000).toFixed(2)} Cr`
      : `₹${(amount / 100000).toFixed(2)} L`;
