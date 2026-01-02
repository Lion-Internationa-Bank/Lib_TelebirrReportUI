// utils.ts
export const parseTelebirrDate = (
  value: string | null | undefined
): Date | null => {
  if (!value) return null;

  // Fix offset: +03 -> +03:00 (required for consistent JS Date parsing)
  let cleaned = value.replace(" ", "T").replace("+03", "+03:00");
  const d = new Date(cleaned);

  if (isNaN(d.getTime())) return null;

  // Normalize to UTC midnight (avoids local TZ bias for date-only filtering)
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

export const parseInputDate = (
  value: string | null | undefined
): Date | null => {
  if (!value) return null;
  const d = new Date(value + "T00:00:00"); // Append time for full datetime
  if (isNaN(d.getTime())) return null;
  d.setUTCHours(0, 0, 0, 0); // UTC midnight (matches server normalization)
  return d;
};