export function parseBoundedInteger(
  value: unknown,
  defaultValue: number,
  maximum: number
): number | null {
  if (value === undefined) return defaultValue;
  if (typeof value !== "string" || value.trim() !== "" && value !== value.trim()) return null;

  const parsed = Number(value);
  if (
    !Number.isSafeInteger(parsed)
    || parsed < 1
    || parsed > maximum
    || String(parsed) !== value
  ) return null;

  return parsed;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:")
      && !url.username
      && !url.password;
  } catch {
    return false;
  }
}

export function isBcryptPasswordWithinLimit(value: string): boolean {
  return Buffer.byteLength(value, "utf8") <= 72;
}
