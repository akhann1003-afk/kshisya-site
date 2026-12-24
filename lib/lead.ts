export type Lead = { name: string; contact: string; date: string; room: string };
const okContact = (v: string) => /^@\w{3,}$/.test(v) || /^\S+@\S+\.\S+$/.test(v) || /^\+?[\d\s()-]{9,}$/.test(v);
export function readLead(b: any): Lead | null {
  const t = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const l = { name: t(b?.name, 100), contact: t(b?.contact, 120), date: t(b?.date, 60), room: t(b?.room, 60) };
  return l.name && okContact(l.contact) ? l : null;
}
