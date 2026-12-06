export const BRAND = {
  name: "SkillBridge",
  tagline: "Connecting Skills to Opportunities",
  email: "hello@skillbridge.learning",
  phone: "+254 700 000 000",
  location: "Nairobi, Kenya. Serving learners worldwide.",
};

export function formatKes(amount: number): string {
  if (amount === 0) return "Free";
  return "KSh " + amount.toLocaleString("en-KE", { maximumFractionDigits: 0 });
}

export function formatDuration(hours: number | string): string {
  const h = typeof hours === "string" ? Number(hours) : hours;
  if (!h || h <= 0) return "Self-paced";
  if (h < 1) return Math.round(h * 60) + " min";
  if (Number.isInteger(h)) return h + " hours";
  return h.toFixed(1) + " hours";
}
