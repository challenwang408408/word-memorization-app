import { format } from 'date-fns';

export function formatExportDate(date: Date): string {
  return format(date, 'yyyyMMdd');
}

export function slugifyFilename(value: string): string {
  const trimmed = value.trim();
  const replaced = trimmed.replace(/\s+/g, '-');
  const cleaned = replaced.replace(/[^a-zA-Z0-9-_]+/g, '');
  return cleaned || 'profile';
}
