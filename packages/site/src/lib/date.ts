/** A post's date as people read it here, e.g. "1 October 2025". */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { dateStyle: "long" });
}

/** Just the year, e.g. "2025", for lists of posts. */
export function formatYear(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric" });
}
