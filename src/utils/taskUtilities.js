export function generateUniqueTaskIdentifier() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

export function retrievePriorityVisualTheme(taskPriorityLevel) {
  switch (taskPriorityLevel) {
    case 'high':
      return {
        cardBorder: 'border-rose-500 hover:border-rose-600 dark:border-rose-500/80 dark:shadow-[0_0_12px_-3px_rgba(244,63,94,0.15)]',
        badge: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/10 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/30',
        label: 'High Priority',
        indicator: 'bg-rose-500',
        focusRing: 'focus-visible:ring-rose-500',
      };
    case 'medium':
      return {
        cardBorder: 'border-amber-400 hover:border-amber-500 dark:border-amber-500/80 dark:shadow-[0_0_12px_-3px_rgba(245,158,11,0.12)]',
        badge: 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-600/10 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/30',
        label: 'Medium Priority',
        indicator: 'bg-amber-500',
        focusRing: 'focus-visible:ring-amber-500',
      };
    case 'low':
    default:
      return {
        cardBorder: 'border-emerald-500 hover:border-emerald-600 dark:border-emerald-500/80 dark:shadow-[0_0_12px_-3px_rgba(16,185,129,0.12)]',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/10 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30',
        label: 'Low Priority',
        indicator: 'bg-emerald-500',
        focusRing: 'focus-visible:ring-emerald-500',
      };
  }
}

export function formatDateTimeForDisplay(isoTimestampString) {
  if (!isoTimestampString) return '';
  const dateObject = new Date(isoTimestampString);
  if (isNaN(dateObject.getTime())) return '';
  
  const dateFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };
  
  const timeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  };
  
  try {
    const formattedDateString = new Intl.DateTimeFormat('en-US', dateFormatOptions).format(dateObject);
    const formattedTimeString = new Intl.DateTimeFormat('en-US', timeFormatOptions).format(dateObject);
    return `${formattedDateString} at ${formattedTimeString}`;
  } catch {
    return dateObject.toLocaleDateString();
  }
}
