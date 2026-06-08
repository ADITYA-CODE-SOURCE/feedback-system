export function formatDate(dateValue) {
  return new Date(dateValue).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getRelativeTime(dateValue) {
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const value = new Date(dateValue).getTime() - Date.now();
  const minutes = Math.round(value / (1000 * 60));

  if (Math.abs(minutes) < 60) {
    return formatter.format(minutes, 'minute');
  }

  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) {
    return formatter.format(hours, 'hour');
  }

  const days = Math.round(hours / 24);
  return formatter.format(days, 'day');
}

export function getPasswordStrength(password) {
  if (!password) {
    return { label: 'Too weak', tone: 'weak', score: 0 };
  }

  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return { label: 'Too weak', tone: 'weak', score };
  }

  if (score <= 3) {
    return { label: 'Moderate', tone: 'medium', score };
  }

  return { label: 'Strong', tone: 'strong', score };
}

export function getApiError(error, fallbackMessage) {
  if (error?.code === 'ERR_NETWORK') {
    return 'Unable to connect to server. Please verify the backend is running.';
  }

  return error?.response?.data?.message || fallbackMessage;
}
