import { PHOTOS } from '~/content/photos';

// Looks up a project photo by its file name (no folder, no .jpg)
export const photoByFile = (file) =>
  Object.values(PHOTOS).flat().find((p) => p.src.endsWith(`/${file}.jpg`));

// "December 21, 2026" from "2026-12-21", in UTC so the build date never shifts
export const longDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
