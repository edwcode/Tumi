const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function formatDate(isoString: string): string {
  return dateFormatter.format(new Date(isoString));
}

export function formatDateTime(isoString: string): string {
  const d = new Date(isoString);
  return `${dateFormatter.format(d)} · ${timeFormatter.format(d)}`;
}

export function formatCurrency(cents: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(cents / 100);
}
