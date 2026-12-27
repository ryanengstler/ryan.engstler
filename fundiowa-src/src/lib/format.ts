export const fmt = (n: number) => n.toLocaleString("en-US");
export const money = (n: number) => "$" + fmt(n);

export const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/,?\s*(iowa|ia)\s*$/, "")
    .replace(/\bsaint\b/g, "st")
    .replace(/\bmt\b/g, "mount")
    .replace(/[^a-z0-9]/g, "");

export function telHref(phone: string) {
  return "tel:+1" + phone.replace(/[^0-9]/g, "");
}
