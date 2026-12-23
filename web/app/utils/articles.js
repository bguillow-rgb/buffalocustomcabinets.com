export { photoByFile } from '~/content/photos';

// "December 21, 2026" from "2026-12-21", in UTC so the build date never shifts
export const longDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
