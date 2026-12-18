export function calendarLink(title: string, start: string, location: string) {
  const instant = new Date(start)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(".000", "");
  return (
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: instant + "/" + instant,
      location,
    })
  );
}
