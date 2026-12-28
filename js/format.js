// Turns numbers and names into text
export const full = (amount) => Math.round(amount || 0).toLocaleString("en-US"); // 1,234,567

export function short(amount) { // 1.2M
  if (amount >= 1e9) return (amount / 1e9).toFixed(1) + "B";
  if (amount >= 1e6) return (amount / 1e6).toFixed(amount >= 1e7 ? 0 : 1) + "M";
  if (amount >= 1e5) return Math.round(amount / 1e3) + "K";
  return full(amount);
}

// Every name that goes into the page passes here, so it is always text and never code
export const safe = (text) => String(text).replace(/[&<>"']/g, (letter) => `&#${letter.charCodeAt(0)};`);
