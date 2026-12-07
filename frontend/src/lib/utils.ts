export function formatCurrency(value: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function toDateInputValue(value: string | Date) {
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0);
}

function endOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}

export function getDayRange(date = new Date()) {
  return {
    startDate: startOfDay(date).toISOString(),
    endDate: endOfDay(date).toISOString(),
  };
}

export function getWeekRange(date = new Date()) {
  const day = date.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const start = new Date(date);
  start.setDate(date.getDate() + diffToMonday);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return {
    startDate: startOfDay(start).toISOString(),
    endDate: endOfDay(end).toISOString(),
  };
}

export function getMonthRange(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  return {
    startDate: startOfDay(start).toISOString(),
    endDate: endOfDay(end).toISOString(),
  };
}

export function getCustomRange(start: string, end: string) {
  return {
    startDate: startOfDay(new Date(start)).toISOString(),
    endDate: endOfDay(new Date(end)).toISOString(),
  };
}

export type DatePreset = 'daily' | 'weekly' | 'monthly' | 'custom' | 'all';

export function resolveDateRange(
  preset: DatePreset,
  customStart?: string,
  customEnd?: string,
) {
  switch (preset) {
    case 'daily':
      return getDayRange();
    case 'weekly':
      return getWeekRange();
    case 'monthly':
      return getMonthRange();
    case 'custom': {
      if (!customStart || !customEnd) return getMonthRange();
      return getCustomRange(customStart, customEnd);
    }
    case 'all':
      return { startDate: undefined, endDate: undefined };
    default:
      return getMonthRange();
  }
}

export function getPeriodLabel(preset: DatePreset) {
  switch (preset) {
    case 'daily':
      return 'Today';
    case 'weekly':
      return 'This week';
    case 'monthly':
      return 'This month';
    case 'custom':
      return 'Custom range';
    case 'all':
      return 'All time';
    default:
      return 'This period';
  }
}

export function getErrorMessage(error: unknown, fallback = 'Something went wrong') {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string | string[] } } })
      .response;
    const message = response?.data?.message;
    if (Array.isArray(message)) return message.join(', ');
    if (typeof message === 'string') return message;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}
