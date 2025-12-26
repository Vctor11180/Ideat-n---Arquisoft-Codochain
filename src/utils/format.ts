// Utilidades de formateo

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('es-BO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
}

export function daysUntil(targetDate: string | Date): number {
  const now = new Date();
  const target = new Date(targetDate);
  const diffTime = target.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getShortAddress(address: string): string {
  if (!address || address === 'GUEST_MODE') return 'Invitado';
  return address.substring(0, 6) + '...' + address.substring(address.length - 4);
}

export function generateId(): string {
  return 'INV-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

export function calculateROI(amount: number, discount: number): number {
  const investment = amount * (1 - discount / 100);
  const profit = amount - investment;
  const roi = (profit / investment) * 100;
  return parseFloat(roi.toFixed(2));
}

