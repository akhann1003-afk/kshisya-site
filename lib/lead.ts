export type Lead = { name: string; email: string; phone: string; messenger: string; date: string; room: string };
const okEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v), okPhone = (v: string) => /^\+?[\d\s()-]{9,}$/.test(v);
// Досить одного контакту; якщо заповнено обидва, обидва мають бути правильні
export function readLead(b: any): Lead | null {
  const t = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const l = { name: t(b?.name, 100), email: t(b?.email, 120), phone: t(b?.phone, 40), messenger: '', date: t(b?.date, 60), room: t(b?.room, 60) };
  if (l.phone && ['Telegram', 'WhatsApp'].includes(b?.messenger)) l.messenger = b.messenger;
  return l.name && (l.email || l.phone) && (!l.email || okEmail(l.email)) && (!l.phone || okPhone(l.phone)) ? l : null;
}
