export function formatTokens(value) {
  if (!value && value !== 0) return '—';
  if (value >= 1_000_000_000) return `${+(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${+(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${+(value / 1_000).toFixed(1)}K`;
  return `${value}`;
}

export function formatPrice(value, currency = 'USD') {
  const symbol = currency === 'USD' ? '$' : '';
  return `${symbol}${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value || 0)}`;
}

export function orderRef(order) {
  if (!order) return '';
  return String(order.id).replace(/-/g, '').slice(-8).toUpperCase();
}