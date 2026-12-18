export function format(iso: string, timeZone: string, time = false) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    ...(time
      ? { hour: "numeric", minute: "2-digit", hour12: true }
      : { dateStyle: "full" }),
  }).format(new Date(iso));
}
export function remaining(iso: string, now: number) {
  const seconds = Math.max(0, Math.ceil((Date.parse(iso) - now) / 1000));
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
}
