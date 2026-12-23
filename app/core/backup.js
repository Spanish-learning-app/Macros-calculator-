// When to remind the person to save a backup (Sprint 4). Everything lives in one browser, which can
// clear it, so a diary worth keeping needs a copy. Pure. Stored as settings.backup:
//   { last?: 'YYYY-MM-DD', later?: 'YYYY-MM-DD' }  (last copy made; "Not now" was tapped)
import { diffDays, isISODate } from './dates.js';

export const BACKUP_MIN_DAYS = 10; // logged days before it is worth asking
export const BACKUP_EVERY_DAYS = 30;
export const BACKUP_LATER_DAYS = 14;

/**
 * @param {{ backup?: object|null, loggedDays: number, today: string }} input
 * @returns {{ due: boolean, last: string|null }}
 */
export function backupReminder({ backup = null, loggedDays, today }) {
  const last = isISODate(backup?.last) ? backup.last : null;
  const later = isISODate(backup?.later) ? backup.later : null;
  const within = (date, days) => date !== null && diffDays(date, today) < days;
  return {
    due:
      loggedDays >= BACKUP_MIN_DAYS &&
      !within(last, BACKUP_EVERY_DAYS) &&
      !within(later, BACKUP_LATER_DAYS),
    last,
  };
}
