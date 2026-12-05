export function formatKelvin(k: number | null, unit: 'K' | 'C'): string {
  if (k === null) return '-';
  if (unit === 'K') return `${k.toFixed(1)} K`;
  return `${(k - 273.15).toFixed(1)} °C`;
}
