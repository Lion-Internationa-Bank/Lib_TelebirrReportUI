// utils.ts
export const parseTelebirrDate = (dateStr: string): Date | null => {
  // Handle format: "2026-02-20 16:29:23+03"
  const match = dateStr.match(/^(\d{4}-\d{2}-\d{2})/);
  if (match) {
    return new Date(match[1] + 'T00:00:00Z');
  }
  return null;
};

export const parseInputDate = (dateStr: string): Date | null => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? null : d;
};

export const parseDateString = (dateStr: string): Date | null => {
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? null : d;
};

export const formatDateForAPI = (dateStr: string): string => {
  // Format: YYYY-MM-DD
  return dateStr;
};

export const formatDateTimeForDisplay = (dateStr: string): string => {
  try {
    const date = new Date(dateStr);
    return date.toLocaleString();
  } catch {
    return dateStr;
  }
};