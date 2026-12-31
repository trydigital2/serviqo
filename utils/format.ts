import { BookingStatus } from '../types';

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

export function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (date.getTime() === today.getTime()) return 'Today';
  if (date.getTime() === tomorrow.getTime()) return 'Tomorrow';

  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function getNextDays(count = 7): { iso: string; day: string; dateNum: string; month: string; label: string }[] {
  const days: { iso: string; day: string; dateNum: string; month: string; label: string }[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    const day = i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-IN', { weekday: 'short' });
    const month = d.toLocaleDateString('en-IN', { month: 'short' });
    days.push({
      iso,
      day,
      dateNum: String(d.getDate()),
      month,
      label: formatDateLabel(iso),
    });
  }
  return days;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function getStatusMeta(status: BookingStatus): {
  label: string;
  color: string;
  bgLight: string;
  bgDark: string;
} {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: '#D97706', bgLight: '#FEF3C7', bgDark: '#451A03' };
    case 'accepted':
      return { label: 'Accepted', color: '#2563EB', bgLight: '#DBEAFE', bgDark: '#172554' };
    case 'in_progress':
      return { label: 'In Progress', color: '#7C3AED', bgLight: '#EDE9FE', bgDark: '#2E1065' };
    case 'completed':
      return { label: 'Completed', color: '#16A34A', bgLight: '#DCFCE7', bgDark: '#052E16' };
    case 'cancelled':
      return { label: 'Cancelled', color: '#64748B', bgLight: '#F1F5F9', bgDark: '#1E293B' };
    case 'rejected':
      return { label: 'Rejected', color: '#DC2626', bgLight: '#FEE2E2', bgDark: '#450A0A' };
  }
}

export function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}
